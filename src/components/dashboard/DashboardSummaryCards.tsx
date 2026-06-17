import { formatTotalCodingTime } from '../../lib/dashboardUtils'
import { formatStatsNumber, formatStatsTime } from '../../lib/useDashboardStatsData'

type Props = {
  totalTime: number
  streakDays: number
  primaryStack: string
  isLoading: boolean
  value: number
  linesOfCode: number
}




function SummaryIcon({ type }: { type: 'time' | 'streak' | 'stack' }) {
  if (type === 'time') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }

  if (type === 'streak') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 3 8 13h4l-1 8 7-12h-4l-1-6Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 7 4 11l4 4M16 7l4 4-4 4M14 5 10 19" />
    </svg>
  )
}

function DashboardSummaryCards({ totalTime, streakDays, primaryStack, isLoading, value, linesOfCode }: Props) {
  
  const cards = [
    {
      label: 'Total Coding Time',
      value: isLoading ? '…' : formatTotalCodingTime(totalTime),
      icon: 'time' as const,
    },
    {
      label: 'Current Streak',
      value: isLoading ? '…' : `${streakDays} Days`,
      icon: 'streak' as const,
    },
    {
      label: 'Primary Tech Stack',
      value: isLoading ? '…' : primaryStack,
      icon: 'stack' as const,
    },
    {
      label: 'Time Today',
      value: isLoading ? '…' : formatStatsTime(value),
      icon: 'time' as const,
    },
    {
      label: 'Lines Of Code',
      value: isLoading ? '…' : formatStatsNumber(linesOfCode),
      icon: 'time' as const,
    },
  ]

  return (
    <section className="dashboard-kpi-grid" aria-label="Summary">
      {cards.map((card) => (
        <article className="dashboard-kpi-card" key={card.label}>
          <div className="dashboard-kpi-card__icon">
            <SummaryIcon type={card.icon} />
          </div>
          <div className="dashboard-kpi-card__body">
            <p className="dashboard-kpi-card__label">{card.label}</p>
            <p className="dashboard-kpi-card__value">{card.value}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

export default DashboardSummaryCards
