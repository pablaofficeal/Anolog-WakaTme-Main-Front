import { useRef } from 'react'

type Props = {
  avatarUrl: string
  initials: string
  isUploading: boolean
  onUpload: (file: File) => void
}

const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
]

function ProfileAvatarCard({ avatarUrl, initials, isUploading, onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)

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

      onUpload(file)
    } finally {
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  return (
    <div className="profile-avatar-block">
      <div className="profile-avatar">
        {avatarUrl ? <img src={avatarUrl} alt="Avatar" /> : <div className="profile-avatar-placeholder">{initials}</div>}
        {isUploading ? (
          <div className="profile-avatar-overlay">
            <span className="profile-spinner" />
          </div>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleFileSelect}
        className="profile-file-input"
      />

      <button
        type="button"
        onClick={triggerFileInput}
        className="btn btn-secondary profile-avatar-button"
        disabled={isUploading}
      >
        {isUploading ? (
          <span className="profile-inline-loader">
            <span className="profile-spinner" /> Loading...
          </span>
        ) : (
          'Change avatar'
        )}
      </button>
    </div>
  )
}

export default ProfileAvatarCard

