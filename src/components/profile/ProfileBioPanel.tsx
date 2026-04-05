type Props = {
  bio: string
  isDeleting: boolean
  onDelete: () => void
}

function ProfileBioPanel({ bio, isDeleting, onDelete }: Props) {
  if (!bio.trim()) return null

  return (
    <section className="profile-bio-panel">
      <div className="profile-panel-header">
        <div>
          <p className="profile-panel-eyebrow">About</p>
          <h2 className="profile-panel-title">Bio</h2>
        </div>
      </div>
      <p className="profile-bio-copy">{bio}</p>
      <div className="profile-bio-actions">
        <button
          type="button"
          className="profile-bio-delete-btn"
          onClick={onDelete}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete bio'}
        </button>
      </div>
    </section>
  )
}

export default ProfileBioPanel
