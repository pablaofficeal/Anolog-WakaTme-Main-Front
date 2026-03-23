import { formatStatsNumber } from '../../lib/useDashboardStatsData'

type LineCodeProps = {
  activeDays: number
  error: string
  isLoading: boolean
  totalLines: number
}

function LineCode({ activeDays, error, isLoading, totalLines }: LineCodeProps) {
  return (
    <section className="dashboard-card dashboard-live-stat-card">
      <div className="dashboard-live-stat-header">
        <div>
          <p className="dashboard-live-stat-eyebrow">Realtime stats</p>
          <h2 className="dashboard-live-stat-title">Lines of code</h2>
        </div>
        <div className="dashboard-live-stat-icon">
        </div>
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty">
          <p>Loading lines of code...</p>
        </div>
      ) : (
        <>
          <div className="dashboard-live-stat-value">{formatStatsNumber(totalLines)}</div>

          <div className="dashboard-live-stat-footer">
            <div className="dashboard-live-stat-pulse">
              <span className="dashboard-live-stat-dot" />
              <span>Updates after each stats event</span>
            </div>

            <div className="dashboard-live-stat-secondary">
              <span>Active days: {formatStatsNumber(activeDays)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default LineCode
