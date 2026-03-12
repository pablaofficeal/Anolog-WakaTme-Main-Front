import { useEffect, useRef } from 'react'
import { useTelemetry } from '../lib/useTelemetry'

const buildMeta = () => {
  try {
    return {
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      lang: navigator.language,
      platform: navigator.platform,
      ua: navigator.userAgent,
      screen: {
        w: window.screen?.width,
        h: window.screen?.height,
      },
      viewport: {
        w: window.innerWidth,
        h: window.innerHeight,
      },
    }
  } catch {
    return {}
  }
}

function TelemetryManager() {
  const { initTelemetry, trackEvent, trackHeartbeat } = useTelemetry()
  const hasStarted = useRef(false)

  useEffect(() => {
    if (hasStarted.current) return
    hasStarted.current = true

    initTelemetry()

    const sessionStartTime = Date.now()

    // Old front: duration_update every 10s
    const durationTimer = window.setInterval(() => {
      const durationSeconds = Math.floor((Date.now() - sessionStartTime) / 1000)
      void trackEvent('duration_update', { duration_seconds: durationSeconds })
    }, 10000)

    const sendHeartbeat = () => {
      void trackHeartbeat(buildMeta())
    }

    // Old front: heartbeat every 5s
    sendHeartbeat()
    const heartbeatTimer = window.setInterval(sendHeartbeat, 5000)

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        sendHeartbeat()
      }
    }

    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const interactive = target?.closest?.('button, a') as HTMLElement | null
      if (!interactive) return

      const link = interactive instanceof HTMLAnchorElement ? interactive : null

      void trackEvent('click', {
        tag: interactive.tagName.toLowerCase(),
        text: (interactive.textContent || '').slice(0, 50).trim(),
        id: (interactive as HTMLElement).id,
        href: link?.href,
        classes: (interactive as HTMLElement).className,
      })
    }

    const finalizeSession = () => {
      const durationSeconds = Math.floor((Date.now() - sessionStartTime) / 1000)
      void trackEvent('session_end', { duration_seconds: durationSeconds })
    }

    document.addEventListener('click', handleGlobalClick)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('beforeunload', finalizeSession)

    return () => {
      window.clearInterval(durationTimer)
      window.clearInterval(heartbeatTimer)
      document.removeEventListener('click', handleGlobalClick)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('beforeunload', finalizeSession)
      finalizeSession()
    }
  }, [initTelemetry, trackEvent, trackHeartbeat])

  return null
}

export default TelemetryManager
