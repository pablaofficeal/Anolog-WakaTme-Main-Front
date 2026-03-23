import { formatStatsNumber } from '../../lib/useDashboardStatsData'

type LineCodeProps = {
  totalLines: number
}

function LineCode({ totalLines }: LineCodeProps) {
  return (
    <div className="dashboard-summary-card">
      <span className="dashboard-summary-value">{formatStatsNumber(totalLines)}</span>
    </div>
  )
}

export default LineCode
