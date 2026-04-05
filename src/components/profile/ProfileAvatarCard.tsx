type Props = {
  avatarUrl: string
  initials: string
}

function ProfileAvatarCard({ avatarUrl, initials }: Props) {
  return (
    <div className="profile-avatar-block">
      <div className="profile-avatar">
        {avatarUrl ? <img src={avatarUrl} alt="Avatar" /> : <div className="profile-avatar-placeholder">{initials}</div>}
      </div>
    </div>
  )
}

export default ProfileAvatarCard
