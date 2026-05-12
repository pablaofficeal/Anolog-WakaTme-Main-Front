type Props = {
  bio: string
}

function ProfileBioPanel({ bio }: Props) {
  if (!bio.trim()) return null

  return (
    <section className="profile-bio-panel">
      <p className="profile-bio-copy">{bio}</p>
    </section>
  )
}

export default ProfileBioPanel
