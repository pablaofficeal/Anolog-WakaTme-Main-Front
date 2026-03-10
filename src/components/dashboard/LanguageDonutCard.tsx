import { useEffect, useMemo, useRef, useState } from 'react'
import {
  formatLanguageMetric,
  normalizeLanguageStats,
  type NormalizedLanguageStats,
} from '../../lib/languageStats'
import { useStats } from '../../lib/useStats'

const EMPTY_RING = 'conic-gradient(rgba(255, 255, 255, 0.08) 0 100%)'

const getRingStyle = (data: NormalizedLanguageStats | null) => {
  if (!data || data.items.length === 0 || data.totalValue <= 0) {
    return EMPTY_RING
  }

  let offset = 0

  return `conic-gradient(${data.items
    .map((item) => {
      const start = offset
      const end = offset + (item.value / data.totalValue) * 100
      offset = end
      return `${item.color} ${start}% ${end}%`
    })
    .join(', ')})`
}

const getSourceLabel = (source: NormalizedLanguageStats['source']) => {
  if (source === 'languages') {
    return 'object.languages'
  }

  if (source === 'array') {
    return 'array'
  }

  return 'unknown'
}

function LanguageDonutCard() {
  const { getLanguageStats } = useStats()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<NormalizedLanguageStats | null>(null)
  const hasLoaded = useRef(false)

  useEffect(() => {
    if (hasLoaded.current) {
      return
    }

    hasLoaded.current = true

    const loadLanguageStats = async () => {
      setIsLoading(true)
      setError('')

      const result = await getLanguageStats()

      if (!result.success) {
        setError(result.error || 'Failed to load language stats')
        setIsLoading(false)
        return
      }

      setStats(normalizeLanguageStats(result.data))
      setIsLoading(false)
    }

    void loadLanguageStats()
  }, [getLanguageStats])

  const ringStyle = useMemo(
    () => ({
      backgroundImage: getRingStyle(stats),
    }),
    [stats],
  )

  return (
    <section className="dashboard-card dashboard-chart-card">
      <div className="dashboard-chart-header">
        <div>
          <p className="dashboard-chart-kicker">API probe</p>
          <h2 className="dashboard-chart-title">Languages</h2>
          <p className="dashboard-chart-subtitle">
            Old dashboard donut chart wired to <code>/api/stats/languages</code>.
          </p>
        </div>
        <div className="dashboard-chart-badge">
          {isLoading ? 'Loading' : error ? 'Error' : `${stats?.items.length || 0} slices`}
        </div>
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : (
        <div className="language-chart-layout">
          <div className="language-chart-visual">
            <div className={`language-donut ${isLoading ? 'is-loading' : ''}`} style={ringStyle}>
              <div className="language-donut-core">
                <span className="language-donut-total">
                  {isLoading ? '...' : formatLanguageMetric(stats?.totalValue || 0)}
                </span>
                <span className="language-donut-caption">total value</span>
              </div>
            </div>
          </div>

          <div className="language-chart-details">
            <div className="language-chart-meta">
              <span>Source: {getSourceLabel(stats?.source || 'unknown')}</span>
              <span>Raw: {stats?.rawCount || 0}</span>
              <span>Skipped: {stats?.skippedCount || 0}</span>
            </div>

            <div className="language-chart-list">
              {isLoading ? (
                <div className="language-chart-empty">
                  <p>Reading language distribution...</p>
                </div>
              ) : stats && stats.items.length > 0 ? (
                stats.items.map((item, index) => (
                  <div className="language-chart-row" key={`${item.label}-${index}`}>
                    <span
                      aria-hidden="true"
                      className="language-chart-swatch"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="language-chart-copy">
                      <span className="language-chart-label">{item.label}</span>
                      <span className="language-chart-value">
                        {formatLanguageMetric(item.value)}
                      </span>
                    </div>
                    <span className="language-chart-percent">{item.percentage}%</span>
                  </div>
                ))
              ) : (
                <div className="language-chart-empty">
                  <p>No valid language data returned by the API.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default LanguageDonutCard
