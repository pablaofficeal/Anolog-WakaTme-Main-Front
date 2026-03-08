const generateUUID = () => {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
        return window.crypto.randomUUID()
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export const useTelemetry = () => {
    const telemetryId = useCookie('Hyjtiejfbgh_id', {
        maxAge: 60 * 60 * 24 * 365 * 2,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    })

    const telemetrySessionId = useCookie('Hyjtiejfbgh_session_id', {
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    })

    const telemetryDeviceId = useCookie('Hyjtiejfbgh_device_id', {
        maxAge: 60 * 60 * 24 * 365 * 5,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    })

    const initTelemetry = () => {
        if (!telemetryId.value) {
            telemetryId.value = generateUUID()
        }
        if (!telemetrySessionId.value) {
            telemetrySessionId.value = generateUUID()
        }
        if (!telemetryDeviceId.value) {
            telemetryDeviceId.value = generateUUID()
        }
    }

    const trackEvent = async (eventType: string, metadata: any = {}) => {
        const config = useRuntimeConfig()
        const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'

        try {
            await fetch(`${backendUrl}/api/telemetry/web`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true'
                },
                body: JSON.stringify({
                    telemetry_id: telemetryId.value,
                    session_id: telemetrySessionId.value,
                    event_type: eventType,
                    metadata: JSON.stringify(metadata),
                    url: window.location.href
                })
            })
        } catch (e) {
            console.error('Failed to send telemetry:', e)
        }
    }

    const trackHeartbeat = async (metadata: any = {}) => {
        const config = useRuntimeConfig()
        const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'

        try {
            await fetch(`${backendUrl}/api/telemetry/heartbeat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true'
                },
                body: JSON.stringify({
                    telemetry_id: telemetryId.value,
                    session_id: telemetrySessionId.value,
                    device_id: telemetryDeviceId.value,
                    metadata: JSON.stringify(metadata),
                    url: window.location.href
                })
            })
        } catch (e) {
            console.error('Failed to send heartbeat:', e)
        }
    }

    const clearSession = () => {
        telemetrySessionId.value = null
    }

    return {
        telemetryId: readonly(telemetryId),
        telemetrySessionId: readonly(telemetrySessionId),
        telemetryDeviceId: readonly(telemetryDeviceId),
        initTelemetry,
        trackEvent,
        trackHeartbeat,
        clearSession
    }
}
