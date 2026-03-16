import type { LanguagePeriod } from '../../lib/languageStats'

type Props = {
  selected: LanguagePeriod
  onChange: (period: LanguagePeriod) => void
}

const PERIODS: { label: string; value: LanguagePeriod }[] = [
  { label: 'Day',   value: 'day'   },
  { label: 'Week',  value: 'week'  },
  { label: 'Month', value: 'month' },
  { label: 'Year',  value: 'year'  },
]

function PeriodTabs({ selected, onChange }: Props) {
  return (
    <div className="dashboard-period-tabs">
      {PERIODS.map((p) => (
        <button
          className={`dashboard-period-tab ${selected === p.value ? 'is-active' : ''}`}
          key={p.value}
          onClick={() => onChange(p.value)}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}

export default PeriodTabs