import { useState, useEffect } from 'react'
import { apiFetch, getErrorMessage } from '../../lib/useApi'

type ProfileData = {
  name?: string
  email?: string
}

function ProfileCard() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [savingName, setSavingName] = useState(false)
  const [savingEmail, setSavingEmail] = useState(false)
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' | '' }>({ message: '', type: '' })

  useEffect(() => {
    apiFetch<ProfileData>('/api/auth/me')
      .then((data) => {
        setName(data.name || '')
        setEmail(data.email || '')
      })
      .catch(() => {})
  }, [])

  const showStatus = (message: string, type: 'success' | 'error') => {
    setStatus({ message, type })
    setTimeout(() => setStatus({ message: '', type: '' }), 3000)
  }

  const handleSaveName = async () => {
    setSavingName(true)
    try {
      await apiFetch('/api/user/update-name', {
        method: 'PUT',
        body: JSON.stringify({ name }),
      })
      showStatus('Name updated successfully', 'success')
    } catch (err) {
      showStatus(getErrorMessage(err, 'Failed to update name'), 'error')
    } finally {
      setSavingName(false)
    }
  }

  const handleSaveEmail = async () => {
    setSavingEmail(true)
    try {
      await apiFetch('/api/user/change-email', {
        method: 'PUT',
        body: JSON.stringify({ email }),
      })
      showStatus('Email updated successfully', 'success')
    } catch (err) {
      showStatus(getErrorMessage(err, 'Failed to update email'), 'error')
    } finally {
      setSavingEmail(false)
    }
  }

  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">Profile</h2>
        <p className="settings-card-desc">Update your name and email address</p>
      </div>

      <div className="settings-field-list">
        <div className="settings-field-row">
          <div className="settings-field-info">
            <label className="settings-field-label">Name</label>
            <span className="settings-field-hint">Your display name</span>
          </div>
          <div className="settings-field-control">
            <input
              className="settings-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            <button
              className="settings-save-btn"
              onClick={handleSaveName}
              disabled={savingName}
            >
              {savingName ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>

        <div className="settings-field-row">
          <div className="settings-field-info">
            <label className="settings-field-label">Email</label>
            <span className="settings-field-hint">Your account email</span>
          </div>
          <div className="settings-field-control">
            <input
              className="settings-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
            <button
              className="settings-save-btn"
              onClick={handleSaveEmail}
              disabled={savingEmail}
            >
              {savingEmail ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {status.message ? (
        <p className={`settings-status settings-status-${status.type}`}>
          {status.message}
        </p>
      ) : null}
    </section>
  )
}

export default ProfileCard