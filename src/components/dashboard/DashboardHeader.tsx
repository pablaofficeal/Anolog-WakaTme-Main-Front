import { useMemo } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import { type AuthUser, useAuth } from '../../lib/useAuth'

const getUserName = (user: AuthUser | null) => {
  if (!user) return 'User'
  const name = user.name
  return typeof name === 'string' && name.trim() ? name : 'User'
}

const getUserInitials = (user: AuthUser | null) => {
  if (!user) return '?'
  const name = typeof user.name === 'string' ? user.name.trim() : ''
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    return parts[0][0].toUpperCase()
  }
  const email = typeof user.email === 'string' ? user.email : ''
  return email ? email[0].toUpperCase() : '?'
}

const getAvatarUrl = (user: AuthUser | null) => {
  const rawAvatar = typeof user?.avatar === 'string' ? user.avatar : ''
  if (!rawAvatar) return ''
  if (rawAvatar.startsWith('http')) return rawAvatar
  return `${getBackendUrl()}${rawAvatar.startsWith('/') ? rawAvatar : `/${rawAvatar}`}`
}

function DashboardHeader({ projectSearch, onProjectSearchChange }: Props) {
  const { user } = useAuth()
  const userName = useMemo(() => getUserName(user), [user])
  const avatarUrl = useMemo(() => getAvatarUrl(user), [user])
  const userInitials = useMemo(() => getUserInitials(user), [user])
  return (
    <header className="dashboard-topbar">
      <div className="dashboard-topbar__actions">
        <a href="/notifications" type="button" className="dashboard-topbar__icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4.5a4.5 4.5 0 0 0-4.5 4.5v2.8l-1.4 2.3h11.8l-1.4-2.3V9A4.5 4.5 0 0 0 12 4.5Z" />
            <path d="M10 18.5a2 2 0 0 0 4 0" />
          </svg>
        </a>
        
        <div className="dashboard-topbar__user">
          {avatarUrl ? (
            <img className="dashboard-topbar__avatar" src={avatarUrl} alt="" loading="lazy" />
          ) : (
            <span className="dashboard-topbar__avatar dashboard-topbar__avatar--placeholder">
              {userInitials}
            </span>
          )}
          <span className="dashboard-topbar__name">{userName}</span>
        </div>
      </div>
    </header>
  )
}
export default DashboardHeader