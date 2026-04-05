import { useEffect, useState } from 'react'
import { apiFetch, getErrorMessage } from '../../lib/useApi'

type UserData = {
  apiToken?: string
}

function ApiTokenCard() {
  const [apiToken, setApiToken] = useState('')
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    apiFetch<UserData>('/api/auth/me')
      .then((data) => {
        if (!isActive) return
        setApiToken(data.apiToken || '')
      })
      .catch((err) => {
        if (!isActive) return
        setError(getErrorMessage(err, 'Failed to load API token'))
      })
      .finally(() => {
        if (!isActive) return
        setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const handleGenerateToken = async () => {
    setIsGenerating(true)
    setError('')

    try {
      const result = await apiFetch<{ token?: string }>('/api/user/token', { method: 'POST' })
      setApiToken(result?.token || '')
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to generate token'))
    } finally {
      setIsGenerating(false)
    }
  }

  const tokenLabel = isLoading ? 'Loading...' : apiToken || 'Not generated yet'

  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">API Token</h2>
        <p className="settings-card-desc">Generate the token used by your editor integration and developer tools</p>
      </div>

      <div className="settings-overview-list">
        <div className="settings-overview-row settings-token-row">
          <div className="settings-export-info">
            <span className="settings-export-name">Current token</span>
            <span className="settings-export-hint">Use this key to connect your coding activity to the app</span>
          </div>
          <code className="settings-token-value">{tokenLabel}</code>
        </div>
      </div>

      <p className="settings-card-note">
        Avatar editing and personal account fields are managed separately in personal settings.
      </p>

      {error ? <p className="settings-export-error settings-card-error">{error}</p> : null}

      <div className="settings-card-actions">
        <button type="button" className="settings-primary-btn" onClick={handleGenerateToken} disabled={isGenerating}>
          {isGenerating ? 'Generating...' : apiToken ? 'Regenerate token' : 'Generate token'}
        </button>
      </div>
    </section>
  )
}

export default ApiTokenCard
