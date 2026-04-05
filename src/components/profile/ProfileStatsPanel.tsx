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
    <section className="profile-stats-panel" aria-label="Profile activity values">
      <div className="profile-sidebar-stats">
        {items.map((item) => (
          <ProfileSidebarStat key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </section>
  )
}

export default ProfileStatsPanel
