import { useEffect, useRef } from 'react'
import { bumpStatsWsTick } from '../lib/statsWsTick'
import { getBackendUrl, getCookie } from '../lib/useApi'

const getWsBase = () => {
  const base = getBackendUrl().replace(/\/$/, '')
  if (base.startsWith('https://')) return base.replace('https://', 'wss://')
  if (base.startsWith('http://')) return base.replace('http://', 'ws://')
  return base
}

function StatsWsManager() {
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimerRef = useRef<number | null>(null)
  const keepAliveTimerRef = useRef<number | null>(null)
  const isConnectingRef = useRef(false)
  const isDisposedRef = useRef(false)
  const lastTokenRef = useRef<string | null>(null)
  const reconnectDelayRef = useRef(3000)

  useEffect(() => {
    isDisposedRef.current = false

    const cleanup = () => {
      isDisposedRef.current = true

      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current)
        reconnectTimerRef.current = null
      }

      if (keepAliveTimerRef.current) {
        window.clearInterval(keepAliveTimerRef.current)
        keepAliveTimerRef.current = null
      }

      const ws = wsRef.current
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        ws.close(1000, 'App unmounted')
      }

      wsRef.current = null
      isConnectingRef.current = false
    }

    const scheduleReconnect = () => {
      if (isDisposedRef.current) {
        return
      }
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current)
      }

      reconnectTimerRef.current = window.setTimeout(() => {
        connect()
      }, reconnectDelayRef.current)
    }

    const connect = () => {
      const token = getCookie('auth_token')
      if (!token) {
        cleanup()
        return
      }

      if (isConnectingRef.current) return
      if (isDisposedRef.current) return

      const wsExisting = wsRef.current
      if (wsExisting && (wsExisting.readyState === WebSocket.OPEN || wsExisting.readyState === WebSocket.CONNECTING)) {
        wsExisting.close(1000, 'Reconnect requested')
      }

      isConnectingRef.current = true

      const url = `${getWsBase()}/api/ws/stats?token=${encodeURIComponent(token)}`

      let ws: WebSocket
      try {
        ws = new WebSocket(url)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('WebSocket: Failed to create WebSocket:', error)
        isConnectingRef.current = false
        scheduleReconnect()
        return
      }

      wsRef.current = ws
      lastTokenRef.current = token

      ws.onopen = () => {
        isConnectingRef.current = false
        reconnectDelayRef.current = 3000
      }

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse((event.data as string) || '{}') as { type?: string }
          if (message?.type === 'stats_updated') {
            bumpStatsWsTick()
          }
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('WebSocket: Error parsing message:', error)
        }
      }

      if (keepAliveTimerRef.current) {
        window.clearInterval(keepAliveTimerRef.current)
      }

      keepAliveTimerRef.current = window.setInterval(() => {
        const current = wsRef.current
        if (current && current.readyState === WebSocket.OPEN) {
          current.send(JSON.stringify({ type: 'ping' }))
        }
      }, 30000)

      ws.onerror = (error) => {
        // eslint-disable-next-line no-console
        console.error('WebSocket: Connection error:', error)
      }

      ws.onclose = (event) => {
        isConnectingRef.current = false

        if (keepAliveTimerRef.current) {
          window.clearInterval(keepAliveTimerRef.current)
          keepAliveTimerRef.current = null
        }

        wsRef.current = null

        if (isDisposedRef.current) {
          return
        }

        if (event.code !== 1000) {
          reconnectDelayRef.current = Math.min(reconnectDelayRef.current + 2000, 15000)
          scheduleReconnect()
        }
      }
    }

    const tokenPoll = window.setInterval(() => {
      if (isDisposedRef.current) return

      const token = getCookie('auth_token')
      const ws = wsRef.current
      const lastToken = lastTokenRef.current

      if (!token) {
        if (ws) cleanup()
        lastTokenRef.current = null
        return
      }

      const tokenChanged = lastToken && token !== lastToken
      const shouldConnect = !ws || ws.readyState === WebSocket.CLOSED || tokenChanged

      if (shouldConnect) {
        connect()
      }
    }, 5000)

    connect()
    window.addEventListener('beforeunload', cleanup, { once: true })

    return () => {
      window.clearInterval(tokenPoll)
      window.removeEventListener('beforeunload', cleanup)
      cleanup()
    }
  }, [])

  return null
}

export default StatsWsManager