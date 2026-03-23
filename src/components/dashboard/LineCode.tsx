import laptopIcon from '../../assets/icon/icon-laptop.png'
import challengeIcon from '../../assets/icon/icon-challenge.png'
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
          <img src={laptopIcon} alt="Laptop icon" width="26" height="26" />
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
              <img src={challengeIcon} alt="Challenge icon" width="18" height="18" />
              <span>Active days: {formatStatsNumber(activeDays)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default LineCode
