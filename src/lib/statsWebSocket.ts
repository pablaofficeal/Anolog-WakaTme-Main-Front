import { getBackendUrl, getCookie } from './useApi'

let ws: WebSocket | null = null
let reconnectTimeout: number | null = null
let isConnecting = false
let keepAliveInterval: number | null = null
let tokenPollInterval: number | null = null
let activeConsumers = 0
let isPageHiding = false
let reconnectAttempts = 0

type Listener = () => void

let tick = 0
const listeners = new Set<Listener>()
let lastBumpAt = 0
const MIN_BUMP_INTERVAL_MS = 1500
const WS_LOG_PREFIX = '[StatsWS]'

const bumpTick = () => {
  const now = Date.now()
  if (now - lastBumpAt < MIN_BUMP_INTERVAL_MS) {
    return
  }
  lastBumpAt = now
  tick += 1
  listeners.forEach((listener) => {
    try {
      listener()
    } catch {
      // ignore
    }
  })
}

export const getStatsWsTick = () => tick

export const subscribeStatsWsTick = (listener: Listener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getWsBase = () => {
  const base = getBackendUrl().replace(/\/$/, '')
  if (base.startsWith('https://')) return base.replace('https://', 'wss://')
  if (base.startsWith('http://')) return base.replace('http://', 'ws://')
  return base
}

const cleanupInternal = () => {
  console.log(WS_LOG_PREFIX, 'cleanupInternal start', {
    reconnectTimeout,
    keepAliveInterval,
    wsState: ws?.readyState,
  })
  if (reconnectTimeout) {
    window.clearTimeout(reconnectTimeout)
    reconnectTimeout = null
  }

  if (keepAliveInterval) {
    window.clearInterval(keepAliveInterval)
    keepAliveInterval = null
  }

  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.close(1000, 'App unmounted')
  }
  ws = null
  isConnecting = false
  reconnectAttempts = 0
  console.log(WS_LOG_PREFIX, 'cleanupInternal done')
}

const attachPageHideHandlers = () => {
  if (typeof window === 'undefined') return
  // Some browsers report "interrupted while the page was loading" when the page is
  // navigating away / being put into bfcache while a WS is connecting.
  const onPageHide = () => {
    isPageHiding = true
    cleanupInternal()
  }
  const onPageShow = () => {
    isPageHiding = false
  }

  window.addEventListener('pagehide', onPageHide)
  window.addEventListener('pageshow', onPageShow)

  return () => {
    window.removeEventListener('pagehide', onPageHide)
    window.removeEventListener('pageshow', onPageShow)
  }
}

let detachPageHideHandlers: (() => void) | null = null

const scheduleReconnect = () => {
  if (reconnectTimeout) {
    window.clearTimeout(reconnectTimeout)
  }

  // If we're offline, wait until the browser reports we're online again.
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const onOnline = () => {
      window.removeEventListener('online', onOnline)
      connectStatsWebSocket()
    }
    window.addEventListener('online', onOnline)
    return
  }

  // Exponential backoff with cap + small jitter to avoid thundering herd.
  const baseDelay = Math.min(30_000, 1000 * Math.pow(2, reconnectAttempts))
  const jitter = Math.floor(Math.random() * 500)
  const delay = Math.max(1000, baseDelay + jitter)

  console.warn(WS_LOG_PREFIX, 'scheduleReconnect', {
    attempt: reconnectAttempts + 1,
    delay,
    baseDelay,
    jitter,
  })

  reconnectTimeout = window.setTimeout(() => {
    connectStatsWebSocket()
  }, delay)
}

export const connectStatsWebSocket = () => {
  const token = getCookie('auth_token')
  if (!token) {
    console.warn(WS_LOG_PREFIX, 'missing auth_token, cleaning up')
    cleanupInternal()
    return
  }

  if (isConnecting) {
    console.log(WS_LOG_PREFIX, 'already connecting, skipping')
    return
  }

  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    console.log(WS_LOG_PREFIX, 'closing existing socket before reconnect', {
      readyState: ws.readyState,
    })
    ws.close(1000, 'Reconnect requested')
  }

  isConnecting = true

  const url = `${getWsBase()}/api/ws/stats?token=${encodeURIComponent(token)}`

  console.log(WS_LOG_PREFIX, 'connecting', { url })

  try {
    ws = new WebSocket(url)
  } catch (error) {
    console.error(WS_LOG_PREFIX, 'Failed to create WebSocket:', error)
    isConnecting = false
    scheduleReconnect()
    return
  }

  ws.onopen = () => {
    console.log(WS_LOG_PREFIX, 'open', {
      protocol: ws?.protocol,
      extensions: ws?.extensions,
      readyState: ws?.readyState,
    })
    isConnecting = false
    reconnectAttempts = 0

    if (keepAliveInterval) {
      window.clearInterval(keepAliveInterval)
    }
    keepAliveInterval = window.setInterval(() => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        const payload = JSON.stringify({ type: 'ping' })
        console.debug(WS_LOG_PREFIX, 'send', payload)
        ws.send(payload)
      }
    }, 30_000)
  }

  ws.onmessage = (event) => {
    console.debug(WS_LOG_PREFIX, 'message raw', event.data)
    try {
      const message = JSON.parse((event.data as string) || '{}') as { type?: string }
      if (message?.type === 'stats_updated') {
        bumpTick()
      } else if (message?.type === 'connected') {
      } else if (message?.type === 'pong') {
      }
    } catch (error) {
      console.error(WS_LOG_PREFIX, 'Error parsing message:', error, 'raw:', event.data)
    }
  }

  ws.onerror = (error) => {
    // Don't spam errors during navigation / bfcache transitions.
    if (!isPageHiding) {
      console.error(WS_LOG_PREFIX, 'Connection error:', error)
    }
  }

  ws.onclose = (event) => {
    isConnecting = false

    if (keepAliveInterval) {
      window.clearInterval(keepAliveInterval)
      keepAliveInterval = null
    }

    ws = null

    // Avoid reconnect loops on expected clean closes (e.g. navigation, dev HMR).
    const shouldReconnect =
      !isPageHiding && event.code !== 1000 && !(event.code === 1001 && event.wasClean)

    // Always log close details for debugging, even on clean shuts.
    console.warn(WS_LOG_PREFIX, 'Closed:', {
      code: event.code,
      reason: event.reason,
      wasClean: event.wasClean,
      willReconnect: shouldReconnect,
      reconnectAttempts,
    })

    if (shouldReconnect) {
      reconnectAttempts += 1
      scheduleReconnect()
    }
  }
}

const startTokenPoll = () => {
  if (tokenPollInterval != null) return
  console.log(WS_LOG_PREFIX, 'startTokenPoll')
  tokenPollInterval = window.setInterval(() => {
    const token = getCookie('auth_token')
    if (!token) {
      console.warn(WS_LOG_PREFIX, 'token missing during poll; cleaning up')
      cleanupInternal()
      return
    }
    if (!ws || ws.readyState === WebSocket.CLOSED) {
      console.warn(WS_LOG_PREFIX, 'ws missing/closed during poll; reconnecting')
      connectStatsWebSocket()
    }
  }, 5000)
}

const stopTokenPoll = () => {
  if (tokenPollInterval != null) {
    window.clearInterval(tokenPollInterval)
    tokenPollInterval = null
    console.log(WS_LOG_PREFIX, 'stopTokenPoll')
  }
}

export const attachStatsWebSocket = () => {
  if (typeof window === 'undefined') return

  activeConsumers += 1
  console.log(WS_LOG_PREFIX, 'attachStatsWebSocket', { activeConsumers })
  if (activeConsumers === 1) {
    if (!detachPageHideHandlers) {
      detachPageHideHandlers = attachPageHideHandlers() ?? null
    }
    connectStatsWebSocket()
    startTokenPoll()
  }
}

export const detachStatsWebSocket = () => {
  if (typeof window === 'undefined') return

  activeConsumers = Math.max(0, activeConsumers - 1)
  console.log(WS_LOG_PREFIX, 'detachStatsWebSocket', { activeConsumers })
  if (activeConsumers === 0) {
    stopTokenPoll()
    cleanupInternal()
    if (detachPageHideHandlers) {
      detachPageHideHandlers()
      detachPageHideHandlers = null
    }
  }
}