import { useEffect, useMemo, useRef, useState } from 'react'
import {
  formatLanguageMetric,
  type LanguageChartItem,
  normalizeLanguageStats,
  type NormalizedLanguageStats,
} from '../../lib/languageStats'
import { useStats } from '../../lib/useStats'

const CHART_SIZE = 320
const CENTER = CHART_SIZE / 2
const OUTER_RADIUS = 116
const INNER_RADIUS = 66
const LABEL_RADIUS = 90

type SliceGeometry = {
  item: LanguageChartItem
  labelX: number
  labelY: number
  path: string
}

const polarToCartesian = (radius: number, angleInDegrees: number) => {
  const angleInRadians = (angleInDegrees * Math.PI) / 180

  return {
    x: CENTER + Math.cos(angleInRadians) * radius,
    y: CENTER + Math.sin(angleInRadians) * radius,
  }
}

const describeArc = (startAngle: number, endAngle: number, outerRadius: number) => {
  const normalizedEndAngle =
    endAngle - startAngle >= 360 ? startAngle + 359.999 : endAngle
  const outerStart = polarToCartesian(outerRadius, startAngle)
  const outerEnd = polarToCartesian(outerRadius, normalizedEndAngle)
  const innerStart = polarToCartesian(INNER_RADIUS, normalizedEndAngle)
  const innerEnd = polarToCartesian(INNER_RADIUS, startAngle)
  const largeArcFlag = normalizedEndAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 ${largeArcFlag} 0 ${innerEnd.x} ${innerEnd.y}`,
    'Z',
  ].join(' ')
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

const buildSlices = (data: NormalizedLanguageStats | null, activeIndex: number): SliceGeometry[] => {
  if (!data || data.items.length === 0 || data.totalValue <= 0) {
    return []
  }

  let angleOffset = -90

  return data.items.map((item, index) => {
    const sweep = (item.value / data.totalValue) * 360
    const startAngle = angleOffset
    const endAngle = angleOffset + sweep
    const midAngle = startAngle + sweep / 2
    const outerRadius = index === activeIndex ? OUTER_RADIUS + 8 : OUTER_RADIUS
    const labelPoint = polarToCartesian(LABEL_RADIUS, midAngle)

    angleOffset = endAngle

    return {
      item,
      labelX: labelPoint.x,
      labelY: labelPoint.y,
      path: describeArc(startAngle, endAngle, outerRadius),
    }
  })
}

function LanguageDonutCard() {
  const { getLanguageStats } = useStats()
  const [activeIndex, setActiveIndex] = useState(0)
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

  useEffect(() => {
    setActiveIndex(0)
  }, [stats])

  const slices = useMemo(() => buildSlices(stats, activeIndex), [activeIndex, stats])
  const activeItem = stats?.items[activeIndex] || stats?.items[0] || null

  return (
    <section className="dashboard-card dashboard-chart-card">
      <div className="dashboard-chart-header">
        <div>
          <h2 className="dashboard-chart-title">Languages</h2>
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
        <div className="language-pie-shell">
          <div className={`language-pie-stage ${isLoading ? 'is-loading' : ''}`}>
            {isLoading ? (
              <div className="language-chart-empty">
                <p>Reading language distribution...</p>
              </div>
            ) : stats && slices.length > 0 ? (
              <>
                <svg
                  aria-label="Languages pie chart"
                  className="language-pie-svg"
                  role="img"
                  viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
                >
                  {slices.map((slice, index) => (
                    <g key={`${slice.item.label}-${index}`}>
                      <path
                        className={`language-pie-slice ${index === activeIndex ? 'is-active' : ''}`}
                        d={slice.path}
                        fill={slice.item.color}
                        onMouseEnter={() => {
                          setActiveIndex(index)
                        }}
                      />
                      {slice.item.percentage >= 7 ? (
                        <text
                          className="language-pie-label"
                          textAnchor="middle"
                          x={slice.labelX}
                          y={slice.labelY}
                        >
                          {Math.round(slice.item.percentage)}%
                        </text>
                      ) : null}
                    </g>
                  ))}
                </svg>
                <div className="language-pie-center">
                  <span className="language-pie-center-kicker">Focused slice</span>
                  <span className="language-pie-center-value">
                    {activeItem ? `${Math.round(activeItem.percentage)}%` : '0%'}
                  </span>
                  <span className="language-pie-center-label">
                    {activeItem ? activeItem.label : 'Languages'}
                  </span>
                  <span className="language-pie-center-meta">
                    {activeItem
                      ? formatLanguageMetric(activeItem.value)
                      : formatLanguageMetric(stats?.totalValue || 0)}
                  </span>
                </div>
              </>
            ) : (
              <div className="language-chart-empty">
                <p>No valid language data returned by the API.</p>
              </div>
            )}
          </div>

          <div className="language-pie-footer">
            <div className="language-pie-legend">
              {stats && stats.items.length > 0
                ? stats.items.map((item, index) => (
                    <button
                      className={`language-pie-legend-item ${index === activeIndex ? 'is-active' : ''}`}
                      key={`${item.label}-legend-${index}`}
                      type="button"
                      onMouseEnter={() => {
                        setActiveIndex(index)
                      }}
                      onFocus={() => {
                        setActiveIndex(index)
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="language-pie-legend-dot"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="language-pie-legend-name">{item.label}</span>
                    </button>
                  ))
                : null}
            </div>

            <div className="language-pie-diagnostics">
              <span>Source: {getSourceLabel(stats?.source || 'unknown')}</span>
              <span>Raw: {stats?.rawCount || 0}</span>
              <span>Skipped: {stats?.skippedCount || 0}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default LanguageDonutCard
