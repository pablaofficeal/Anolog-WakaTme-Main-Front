import { useState } from 'react'
import {
  apiFetch,
  deleteCookie,
  getCookie,
  getErrorMessage,
  setCookie,
} from './useApi'

const TELEMETRY_ID_COOKIE = 'Hyjtiejfbgh_id'
const TELEMETRY_SESSION_COOKIE = 'Hyjtiejfbgh_session_id'
const TELEMETRY_DEVICE_COOKIE = 'Hyjtiejfbgh_device_id'

const TELEMETRY_ID_MAX_AGE = 60 * 60 * 24 * 365 * 2
const TELEMETRY_DEVICE_MAX_AGE = 60 * 60 * 24 * 365 * 5

const createUuid = () => {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return window.crypto.randomUUID()
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16)
    const value = char === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}

const getIsSecure = () =>
  typeof window !== 'undefined' && window.location.protocol === 'https:'

export const useTelemetry = () => {
  const [telemetryId, setTelemetryId] = useState<string | null>(() =>
    getCookie(TELEMETRY_ID_COOKIE),
  )
  const [telemetrySessionId, setTelemetrySessionId] = useState<string | null>(() =>
    getCookie(TELEMETRY_SESSION_COOKIE),
  )
  const [telemetryDeviceId, setTelemetryDeviceId] = useState<string | null>(() =>
    getCookie(TELEMETRY_DEVICE_COOKIE),
  )

  const ensureTelemetryIds = () => {
    const nextTelemetryId = telemetryId || createUuid()
    const nextTelemetrySessionId = telemetrySessionId || createUuid()
    const nextTelemetryDeviceId = telemetryDeviceId || createUuid()
    const secure = getIsSecure()

    if (!telemetryId) {
      setCookie(TELEMETRY_ID_COOKIE, nextTelemetryId, {
        maxAge: TELEMETRY_ID_MAX_AGE,
        sameSite: 'lax',
        secure,
      })
      setTelemetryId(nextTelemetryId)
    }

    if (!telemetrySessionId) {
      setCookie(TELEMETRY_SESSION_COOKIE, nextTelemetrySessionId, {
        sameSite: 'lax',
        secure,
      })
      setTelemetrySessionId(nextTelemetrySessionId)
    }

    if (!telemetryDeviceId) {
      setCookie(TELEMETRY_DEVICE_COOKIE, nextTelemetryDeviceId, {
        maxAge: TELEMETRY_DEVICE_MAX_AGE,
        sameSite: 'lax',
        secure,
      })
      setTelemetryDeviceId(nextTelemetryDeviceId)
    }

    return {
      deviceId: nextTelemetryDeviceId,
      sessionId: nextTelemetrySessionId,
      telemetryId: nextTelemetryId,
    }
  }

  const initTelemetry = () => {
    ensureTelemetryIds()
  }

  const trackEvent = async (
    eventType: string,
    metadata: Record<string, unknown> = {},
  ) => {
    try {
      const ids = ensureTelemetryIds()

      await apiFetch('/api/telemetry/web', {
        body: JSON.stringify({
          event_type: eventType,
          metadata: JSON.stringify(metadata),
          session_id: ids.sessionId,
          telemetry_id: ids.telemetryId,
          url: typeof window !== 'undefined' ? window.location.href : '',
        }),
        method: 'POST',
      })
    } catch (error) {
      console.error('Failed to send telemetry:', getErrorMessage(error))
    }
  }

  const trackHeartbeat = async (
    metadata: Record<string, unknown> = {},
  ) => {
    try {
      const ids = ensureTelemetryIds()

      await apiFetch('/api/telemetry/heartbeat', {
        body: JSON.stringify({
          device_id: ids.deviceId,
          metadata: JSON.stringify(metadata),
          session_id: ids.sessionId,
          telemetry_id: ids.telemetryId,
          url: typeof window !== 'undefined' ? window.location.href : '',
        }),
        method: 'POST',
      })
    } catch (error) {
      console.error('Failed to send heartbeat:', getErrorMessage(error))
    }
  }

  const clearSession = () => {
    deleteCookie(TELEMETRY_SESSION_COOKIE)
    setTelemetrySessionId(null)
  }

  return {
    clearSession,
    initTelemetry,
    telemetryDeviceId,
    telemetryId,
    telemetrySessionId,
    trackEvent,
    trackHeartbeat,
  }
}
