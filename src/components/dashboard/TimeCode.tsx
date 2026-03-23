import { formatStatsTime } from '../../lib/useDashboardStatsData'

type TimeCodeProps = {
  error: string
  isLoading: boolean
  todayTime: number
  totalTime: number
}

function TimeCode({ error, isLoading, todayTime, totalTime }: TimeCodeProps) {
  return (
    <section className="dashboard-card dashboard-live-stat-card">
      <div className="dashboard-live-stat-header">
        <div>
          <p className="dashboard-live-stat-eyebrow">Realtime stats</p>
          <h2 className="dashboard-live-stat-title">Coding time</h2>
        </div>
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty">
          <p>Loading coding time...</p>
        </div>
      ) : (
        <>
          <div className="dashboard-live-stat-value">{formatStatsTime(todayTime)}</div>

          <div className="dashboard-live-stat-footer">
            <div className="dashboard-live-stat-pulse">
              <span className="dashboard-live-stat-dot" />
              <span>Today tracked in realtime</span>
            </div>

            <div className="dashboard-live-stat-secondary">
              <span>Total time: {formatStatsTime(totalTime)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default TimeCode
