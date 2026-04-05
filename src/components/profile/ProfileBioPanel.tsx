type Props = {
  bio: string
}

function ProfileBioPanel({ bio }: Props) {
  if (!bio.trim()) return null

  return (
    <section className="profile-panel profile-bio-panel">
      <div className="profile-panel-header">
        <div>
          <p className="profile-panel-eyebrow">About</p>
          <h2 className="profile-panel-title">Bio</h2>
        </div>
      </div>
      <p className="profile-bio-copy">{bio}</p>
    </section>
  )
}

export default ProfileBioPanel
