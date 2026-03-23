import { formatStatsNumber } from '../../lib/useDashboardStatsData'

type LineCodeProps = {
  totalLines: number
}

function LineCode({ totalLines }: LineCodeProps) {
  return (
    <div className="dashboard-summary-card">
      <h2 className="dashboard-summary-label">Total Lines</h2>
      <span className="dashboard-summary-value">{formatStatsNumber(totalLines)}</span>
    </div>
  )
}

export default LineCode
