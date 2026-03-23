import { formatStatsTime } from '../../lib/useDashboardStatsData'

type TimeCodeProps = {
  value: number
}

function TimeCode({ value }: TimeCodeProps) {
  return (
    <div className="dashboard-summary-card">
      <h2 className="dashboard-summary-label">Time Today</h2>
      <span className="dashboard-summary-value">{formatStatsTime(value)}</span>
    </div>
  )
}

export default TimeCode
