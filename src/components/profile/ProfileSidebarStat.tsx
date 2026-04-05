type Props = {
  label: string
  value: string | number
}

function ProfileSidebarStat({ label, value }: Props) {
  return (
    <div className="profile-sidebar-stat" aria-label={label} title={label}>
      <strong>{value}</strong>
    </div>
  )
}

export default ProfileSidebarStat
