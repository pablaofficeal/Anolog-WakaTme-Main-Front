import { useState } from 'react'
import { apiFetch, getErrorMessage } from '../../lib/useApi'

function ApiTokenCard() {
  const [revealedToken, setRevealedToken] = useState('')
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateToken = async () => {
    setIsGenerating(true)
    setError('')

    try {
      const result = await apiFetch<{ token?: string }>('/api/user/token', { method: 'POST' })
      setRevealedToken(result?.token || '')
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to generate token'))
    } finally {
      setIsGenerating(false)
    }
  }

  const tokenLabel = revealedToken || 'Hidden after refresh. Generate a new token to reveal it once.'

  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">API Token</h2>
        <p className="settings-card-desc">Generate the token used by your editor integration and reveal it only once in this session</p>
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
        After page reload the token is hidden again. Generate a new one if you need to copy it later.
      </p>

      {error ? <p className="settings-export-error settings-card-error">{error}</p> : null}

      <div className="settings-card-actions">
        <button type="button" className="settings-primary-btn" onClick={handleGenerateToken} disabled={isGenerating}>
          {isGenerating ? 'Generating...' : revealedToken ? 'Regenerate token' : 'Generate token'}
        </button>
      </div>
    </section>
  )
}

export default ApiTokenCard
