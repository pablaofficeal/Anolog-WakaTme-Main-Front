import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../../lib/useApi'

type ProfileData = {
  id?: number
  name?: string
  email?: string
  uuid?: string
}

function ProfileCard() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [uuid, setUuid] = useState('')
  const [id, setId] = useState('')

  useEffect(() => {
    apiFetch<any>('/api/auth/me')
      .then((data) => {
        const profile = data?.user || data || {}
        setName(profile.name || '')
        setEmail(profile.email || '')
        setUuid(profile.uuid || '')
      })
      .catch(() => {})
  }, [])

  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">Personal Data</h2>
      </div>

      <div className="settings-overview-list">
        <div className="settings-overview-row">
          <div className="settings-export-info">
            <span className="settings-export-name">Name</span>
          </div>
          <span className="settings-overview-value">{name || 'Not set'}</span>
        </div>
        <div className="settings-overview-row">
          <div className="settings-export-info">
            <span className="settings-export-name">Email</span>
          </div>
          <span className="settings-overview-value">{email || 'Not set'}</span>
        </div>
          <div className="settings-overview-row">
            <div className="settings-export-info">
              <span className="settings-export-name">UUID</span>
            </div>
            <span className="settings-overview-value">{uuid || 'Not set'}</span>
          </div>
           <div className="settings-overview-row" style={{ display: 'none' }}>
            <div className="settings-export-info">
              <span className="settings-export-name">ID</span>
            </div>
            <span className="settings-overview-value">{id || 'Not set'}</span>
          </div>
      </div>
      <div className="settings-card-actions">
        <Link className="settings-primary-btn settings-link-btn" to="/settings/personal">
          Open personal data
        </Link>
      </div>
    </section>
  )
}

export default ProfileCard
