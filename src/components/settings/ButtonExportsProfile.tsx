import { useState } from 'react'
import { getBackendUrl, getCookie, readJsonCookie } from '../../lib/useApi'

function ButtonExportsProfile() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const handleExportClick = async () => {
        setIsLoading(true)
        setError('')

        try {
            const token = getCookie('auth_token')
            const user = readJsonCookie<Record<string, unknown>>('user')
            const headers = new Headers()

            headers.set('ngrok-skip-browser-warning', 'true')

            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }

            if (user && typeof user === 'object' && user.id != null) {
                headers.set('id', String(user.id))
            }

            const response = await fetch(`${getBackendUrl()}/api/export/my-data`, {
                method: 'GET',
                headers,
                credentials: 'include',
            })

            if (!response.ok) {
                throw new Error(`Export failed (${response.status})`)
            }

            const blob = await response.blob()
            const blobUrl = URL.createObjectURL(blob)
            const link = document.createElement('a')

            link.href = blobUrl
            link.download = 'my-data-export.json'
            document.body.appendChild(link)
            link.click()
            link.remove()
            URL.revokeObjectURL(blobUrl)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Export failed')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <button
                className="settings-export-btn"
                onClick={handleExportClick}
                disabled={isLoading}
            >
                {isLoading ? (
                    <span className="settings-export-btn-loading">Preparing...</span>
                ) : (
                    'Export'
                )}
            </button>
            {error ? <p className="settings-export-error">{error}</p> : null}
        </>
    )
}

export default ButtonExportsProfile
