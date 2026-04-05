import { useEffect, useRef, useState } from 'react'
import { apiFetch, getBackendUrl, getErrorMessage } from '../../lib/useApi'
import SettingsSectionCard from './SettingsSectionCard'
import SettingsStatusMessage from './SettingsStatusMessage'

type CurrentUserResponse = {
  avatar?: string
  email?: string
  name?: string
}

const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
]

const resolveAvatarUrl = (raw: string) => {
  if (!raw) return ''
  if (raw.startsWith('http')) return raw
  return `${getBackendUrl()}${raw.startsWith('/') ? raw : `/${raw}`}`
}

const getInitials = (name: string, email: string) => {
  if (name.trim()) {
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }
    return parts[0][0].toUpperCase()
  }

  return (email.trim()[0] || '?').toUpperCase()
}

function AvatarSettingsCard() {
  const [avatarUrl, setAvatarUrl] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [name, setName] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState<'' | 'error' | 'success'>('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    let isActive = true

    apiFetch<CurrentUserResponse>('/api/auth/me')
      .then((data) => {
        if (!isActive) return
        setAvatarUrl(resolveAvatarUrl(data.avatar || ''))
        setEmail(data.email || '')
        setName(data.name || '')
      })
      .catch((err) => {
        if (!isActive) return
        const message = getErrorMessage(err, 'Failed to load avatar')
        setError(message)
        setStatusMessage(message)
        setStatusType('error')
      })
      .finally(() => {
        if (!isActive) return
        setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const triggerFileInput = () => inputRef.current?.click()

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File too large. Maximum size: 5MB')
      }

      if (!ACCEPTED_TYPES.includes(file.type)) {
        throw new Error('Invalid file format. Allowed: JPG, PNG, GIF, WEBP')
      }

      setIsUploading(true)
      setError('')
      setStatusMessage('')
      setStatusType('')

      const formData = new FormData()
      formData.append('avatar', file)

      const result = await apiFetch<{ avatar?: string }>('/api/user/upload-avatar', {
        method: 'POST',
        body: formData,
      })

      setAvatarUrl(resolveAvatarUrl(result?.avatar || ''))
      setStatusMessage('Avatar updated successfully')
      setStatusType('success')
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to upload avatar')
      setError(message)
      setStatusMessage(message)
      setStatusType('error')
    } finally {
      if (inputRef.current) {
        inputRef.current.value = ''
      }
      setIsUploading(false)
    }
  }

  const initials = getInitials(name, email)

  return (
    <SettingsSectionCard
      title="Change Avatar"
      description="Upload the profile image used across your account and public profile."
      footer={(
        <button
          className="settings-primary-btn"
          type="button"
          onClick={triggerFileInput}
          disabled={isUploading || isLoading}
        >
          {isUploading ? 'Uploading...' : 'Change avatar'}
        </button>
      )}
    >
      <div className="settings-avatar-section">
        <div className="settings-avatar-preview">
          {avatarUrl ? (
            <img src={avatarUrl} alt="Avatar" />
          ) : (
            <div className="settings-avatar-placeholder">{initials}</div>
          )}
        </div>
        <div className="settings-avatar-copy">
          <p className="settings-avatar-title">Current avatar</p>
          <p className="settings-avatar-hint">Recommended square image, up to 5MB.</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleFileSelect}
        className="settings-visually-hidden-input"
      />

      <SettingsStatusMessage message={statusMessage || error} type={statusType} />
    </SettingsSectionCard>
  )
}

export default AvatarSettingsCard
