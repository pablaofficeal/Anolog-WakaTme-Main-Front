import { getBackendUrl, getCookie } from './useApi'

let ws: WebSocket | null = null
let reconnectTimeout: number | null = null
let isConnecting = false
let keepAliveInterval: number | null = null

type Listener = () => void

let tick = 0
const listeners = new Set<Listener>()
let lastBumpAt = 0
const MIN_BUMP_INTERVAL_MS = 1500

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
  if (reconnectTimeout) {
    window.clearTimeout(reconnectTimeout)
    reconnectTimeout = null
  }

  if (keepAliveInterval) {
    window.clearInterval(keepAliveInterval)
    keepAliveInterval = null
  }

  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    ws.close(1000, 'App unmounted')
  }
  ws = null
  isConnecting = false
}

const scheduleReconnect = () => {
  if (reconnectTimeout) {
    window.clearTimeout(reconnectTimeout)
  }

  reconnectTimeout = window.setTimeout(() => {
    connectStatsWebSocket()
  }, 3000)
}

export const connectStatsWebSocket = () => {
  const token = getCookie('auth_token')
  if (!token) {
    cleanupInternal()
    return
  }

  if (isConnecting) {
    return
  }

  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    ws.close(1000, 'Reconnect requested')
  }

  isConnecting = true

  const url = `${getWsBase()}/api/ws/stats?token=${encodeURIComponent(token)}`

  try {
    ws = new WebSocket(url)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('WebSocket: Failed to create WebSocket:', error)
    isConnecting = false
    scheduleReconnect()
    return
  }

  ws.onopen = () => {
    isConnecting = false

    if (keepAliveInterval) {
      window.clearInterval(keepAliveInterval)
    }
    keepAliveInterval = window.setInterval(() => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'ping' }))
      }
    }, 30_000)
  }

  ws.onmessage = (event) => {
    try {
      const message = JSON.parse((event.data as string) || '{}') as { type?: string }
      if (message?.type === 'stats_updated') {
        bumpTick()
      } else if (message?.type === 'connected') {
        // no-op
      } else if (message?.type === 'pong') {
        // no-op
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('WebSocket: Error parsing message:', error)
    }
  }

  ws.onerror = (error) => {
    // eslint-disable-next-line no-console
    console.error('WebSocket: Connection error:', error)
  }

  ws.onclose = (event) => {
    isConnecting = false

    if (keepAliveInterval) {
      window.clearInterval(keepAliveInterval)
      keepAliveInterval = null
    }

    ws = null

    if (event.code !== 1000) {
      scheduleReconnect()
    }
  }
}

export const initStatsWebSocket = () => {
  if (typeof window === 'undefined') return

  connectStatsWebSocket()

  const tokenPoll = window.setInterval(() => {
    const token = getCookie('auth_token')
    if (!token) {
      cleanupInternal()
      return
    }
    if (!ws || ws.readyState === WebSocket.CLOSED) {
      connectStatsWebSocket()
    }
  }, 5000)

  window.addEventListener(
    'beforeunload',
    () => {
      window.clearInterval(tokenPoll)
      cleanupInternal()
    },
    { once: true },
  )
}


