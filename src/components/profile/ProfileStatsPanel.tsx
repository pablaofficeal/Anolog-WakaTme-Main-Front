import ProfileSidebarStat from './ProfileSidebarStat'

type ProfileStatItem = {
  label: string
  value: string | number
}

type Props = {
  items: ProfileStatItem[]
}

function ProfileStatsPanel({ items }: Props) {
  return (
    <section className="profile-panel profile-stats-panel">
      <div className="profile-panel-header">
        <div>
          <p className="profile-panel-eyebrow">Stats</p>
          <h2 className="profile-panel-title">Profile activity</h2>
        </div>
      </div>

      <div className="profile-sidebar-stats">
        {items.map((item) => (
          <ProfileSidebarStat key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </section>
  )
}

export default ProfileStatsPanel
