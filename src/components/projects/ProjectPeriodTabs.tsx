import type { ProjectStatsPeriod } from '../../lib/useProjectStatsData'

type Props = {
  selected: ProjectStatsPeriod
  onChange: (period: ProjectStatsPeriod) => void
}

const PERIODS: { label: string; value: ProjectStatsPeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

function ProjectPeriodTabs({ selected, onChange }: Props) {
  return (
    <div className="projects-period-tabs">
      {PERIODS.map((period) => (
        <button
          className={`projects-period-tab ${selected === period.value ? 'is-active' : ''}`}
          key={period.value}
          onClick={() => onChange(period.value)}
          type="button"
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}

export default ProjectPeriodTabs
