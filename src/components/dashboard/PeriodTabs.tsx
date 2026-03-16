type Props<TPeriod extends string> = {
  selected: TPeriod
  onChange: (period: TPeriod) => void
  periods: { label: string; value: TPeriod }[]
  variant?: 'tabs' | 'arrows'
}

function PeriodTabs<TPeriod extends string>({ selected, onChange, periods, variant = 'tabs' }: Props<TPeriod>) {
  if (variant === 'arrows') {
    const idx = Math.max(0, periods.findIndex((p) => p.value === selected))
    const prev = periods[(idx - 1 + periods.length) % periods.length]
    const next = periods[(idx + 1) % periods.length]
    const label = periods.find((p) => p.value === selected)?.label ?? String(selected)

    return (
      <div className="dashboard-mini-period-switch" aria-label="Period switch">
        <button
          type="button"
          className="dashboard-mini-period-btn"
          aria-label="Previous period"
          onClick={() => onChange(prev.value)}
        >
          ‹
        </button>
        <div className="dashboard-mini-period-label">{label}</div>
        <button
          type="button"
          className="dashboard-mini-period-btn"
          aria-label="Next period"
          onClick={() => onChange(next.value)}
        >
          ›
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard-period-tabs">
      {periods.map((p) => (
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