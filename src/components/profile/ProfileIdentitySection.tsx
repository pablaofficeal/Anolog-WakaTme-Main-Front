import { Link } from 'react-router-dom'
import ProfileAvatarCard from './ProfileAvatarCard'

type Props = {
  avatarUrl: string
  handle: string
  initials: string
  isHireable: boolean
  isUploadingAvatar: boolean
  joinedDate: string
  location: string
  name: string
  onUploadAvatar: (file: File) => void
  totalTrackedText: string
}

function ProfileIdentitySection({
  avatarUrl,
  handle,
  initials,
  isHireable,
  isUploadingAvatar,
  joinedDate,
  location,
  name,
  onUploadAvatar,
  totalTrackedText,
}: Props) {
  return (
    <section className="profile-identity-section">
      <ProfileAvatarCard
        avatarUrl={avatarUrl}
        initials={initials}
        isUploading={isUploadingAvatar}
        onUpload={onUploadAvatar}
      />

      <div className="profile-identity-actions">
        <Link className="settings-primary-btn settings-link-btn profile-edit-link-btn" to="/settings/personal">
          Edit profile
        </Link>
      </div>

      <div className="profile-sidebar-copy">
        <span className={`profile-status-pill ${isHireable ? 'is-available' : 'is-busy'}`}>
          {isHireable ? 'Open to work' : 'On current sprint'}
        </span>
        <h1 className="profile-display-name">{name || 'Anonymous developer'}</h1>
        <p className="profile-handle">{handle}</p>

        <div className="profile-profile-tags">
          <span className="profile-profile-tag">Analog WakaTime</span>
          <span className="profile-profile-tag is-accent">{totalTrackedText}</span>
        </div>

        <div className="profile-meta-list">
          <p className="profile-meta-line">{location || 'Location not set yet'}</p>
          <p className="profile-meta-line">{joinedDate ? `Joined ${joinedDate}` : 'Join date unavailable'}</p>
        </div>
      </div>
    </section>
  )
}

export default ProfileIdentitySection
