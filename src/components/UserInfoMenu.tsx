import { useMemo } from 'react'
import { getBackendUrl } from '../lib/useApi'
import { type AuthUser, useAuth } from '../lib/useAuth'
import ProfileAvatarCard from './profile/ProfileAvatarCard'

const getUserName = (user: AuthUser | null) => {
  if (!user) {
    return 'User'
  }

  const name = user.name

  return typeof name === 'string' && name.trim() ? name : 'User'
}

const getUserInitials = (user: AuthUser | null) => {
  if (!user) {
    return '?'
  }

  const name = typeof user.name === 'string' ? user.name.trim() : ''

  if (name) {
    const parts = name.split(/\s+/).filter(Boolean)

    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }

    return parts[0][0].toUpperCase()
  }

  const email = typeof user.email === 'string' ? user.email : ''
  return email ? email[0].toUpperCase() : '?'
}

const getAvatarUrl = (user: AuthUser | null) => {
  const rawAvatar = typeof user?.avatar === 'string' ? user.avatar : ''

  if (!rawAvatar) {
    return ''
  }

  if (rawAvatar.startsWith('http')) {
    return rawAvatar
  }

  return `${getBackendUrl()}${rawAvatar.startsWith('/') ? rawAvatar : `/${rawAvatar}`}`
}

function UserInfoMenu() {
  const { user } = useAuth()
  const userName = useMemo(() => getUserName(user), [user])
  const avatarUrl = useMemo(() => getAvatarUrl(user), [user])
  const userInitials = useMemo(() => getUserInitials(user), [user])

  return (
    <div className="user-menu">
      <div className="user-info">
        {avatarUrl ? (
          <div className="user-avatar">
            <ProfileAvatarCard avatarUrl={avatarUrl} initials={userInitials} />
          </div>
        ) : (
          <div className="user-avatar-placeholder">{userInitials}</div>
        )}
        <span className="user-name">{userName}</span>
      </div>
    </div>
  )
}

export default UserInfoMenu