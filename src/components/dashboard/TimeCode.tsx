import { formatStatsTime } from '../../lib/useDashboardStatsData'

type TimeCodeProps = {
  value: number
}

function TimeCode({ value }: TimeCodeProps) {
  if (value <= 0) return null

  return (
    <div className="dashboard-summary-column dashboard-summary-column-time">
      <span className="dashboard-summary-value">{formatStatsTime(value)}</span>
    </div>
  )
}

export default TimeCode
