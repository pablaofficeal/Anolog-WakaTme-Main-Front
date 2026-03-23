import { formatStatsNumber } from '../../lib/useDashboardStatsData'

type LineCodeProps = {
  todayLines: number
}

function LineCode({ todayLines }: LineCodeProps) {
  return (
    <div className="dashboard-summary-card">
      <h2 className="dashboard-summary-label">Lines Today</h2>
      <span className="dashboard-summary-value">{formatStatsNumber(todayLines)}</span>
    </div>
  )
}

export default LineCode
