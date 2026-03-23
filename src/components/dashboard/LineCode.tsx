import { formatStatsNumber } from '../../lib/useDashboardStatsData'

type LineCodeProps = {
  totalLines: number
}

function LineCode({ totalLines }: LineCodeProps) {
  if (totalLines <= 0) return null

  return (
    <div className="dashboard-summary-column dashboard-summary-column-lines">
      <span className="dashboard-summary-value">{formatStatsNumber(totalLines)}</span>
    </div>
  )
}

export default LineCode
