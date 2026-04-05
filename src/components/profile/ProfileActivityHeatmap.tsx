import { cloneElement, useMemo } from 'react'
import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'
import type { ActivityDataItem } from '../../lib/useActivityData'

const HEATMAP_PERIODS = [
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
] as const

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

type HeatmapValue = {
  count: number
  date: string
}

type Props = {
  data: ActivityDataItem[]
  error: string
  isLoading: boolean
  onChangePeriod: (period: string) => void
  selectedPeriod: string
}

const toStartOfDay = (value: Date) =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate())

const normalizeApiDate = (value: string) => {
  const normalized = value.trim().slice(0, 10)
  const [year, month, day] = normalized.split('-').map(Number)

  if ([year, month, day].every(Number.isFinite)) {
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return null
  }

  const normalizedDate = toStartOfDay(parsed)
  const parsedYear = normalizedDate.getFullYear()
  const parsedMonth = String(normalizedDate.getMonth() + 1).padStart(2, '0')
  const parsedDay = String(normalizedDate.getDate()).padStart(2, '0')
  return `${parsedYear}-${parsedMonth}-${parsedDay}`
}

const getDateRange = (period: string) => {
  const visibleDays = period === 'month' ? 42 : 364
  const end = toStartOfDay(new Date())
  const start = new Date(end)
  start.setDate(end.getDate() - (visibleDays - 1))

  return { end, start }
}

const getHeatmapLevel = (value: number, maxValue: number) => {
  if (value <= 0 || maxValue <= 0) return 0
  const ratio = value / maxValue

  if (ratio <= 0.25) return 1
  if (ratio <= 0.5) return 2
  if (ratio <= 0.75) return 3
  return 4
}

const formatHeatmapValue = (value: number) => {
  const safeValue = Number.isFinite(value) ? value : 0
  const hours = Math.floor(safeValue / 3600)
  const minutes = Math.floor((safeValue % 3600) / 60)

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }

  if (minutes > 0) {
    return `${minutes}m`
  }

  return `${safeValue}s`
}

function ProfileActivityHeatmap({
  data,
  error,
  isLoading,
  onChangePeriod,
  selectedPeriod,
}: Props) {
  const { end, start } = useMemo(() => getDateRange(selectedPeriod), [selectedPeriod])
  const title = selectedPeriod === 'month' ? 'Activity last month' : 'Activity last year'

  const values = useMemo<HeatmapValue[]>(
    () => {
      const countsByDate = new Map<string, number>()

      data.forEach((item) => {
        const normalizedDate = normalizeApiDate(item.date)
        if (!normalizedDate) return

        countsByDate.set(
          normalizedDate,
          (countsByDate.get(normalizedDate) ?? 0) + (Number(item.value) || 0),
        )
      })

      return Array.from(countsByDate.entries()).map(([date, count]) => ({
        count,
        date,
      }))
    },
    [data],
  )

  const activeDays = useMemo(() => data.filter((item) => Number(item.value) > 0).length, [data])
  const maxCount = useMemo(
    () => values.reduce((currentMax, item) => Math.max(currentMax, item.count), 0),
    [values],
  )

  return (
    <section className="profile-panel profile-activity-panel">
      <div className="profile-panel-header">
        <div>
          <p className="profile-panel-eyebrow">Activity</p>
          <h2 className="profile-panel-title">{title}</h2>
          <p className="profile-panel-subtitle">
            Calendar overview of your tracked coding sessions across the selected period.
          </p>
        </div>
        <div className="profile-panel-tools">
          <span className="profile-summary-pill">{activeDays} active days</span>
          <div className="dashboard-period-tabs">
            {HEATMAP_PERIODS.map((period) => (
              <button
                type="button"
                key={period.value}
                className={`dashboard-period-tab ${selectedPeriod === period.value ? 'is-active' : ''}`}
                onClick={() => onChangePeriod(period.value)}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error ? (
        <div className="profile-chart-state">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="profile-chart-state">
          <p>Loading coding heatmap...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="profile-chart-state">
          <p>No activity data yet.</p>
        </div>
      ) : (
        <div className="profile-heatmap-shell">
          <div className="profile-heatmap-scroll profile-heatmap-library-shell">
            <CalendarHeatmap
              classForValue={(value) => `color-github-${getHeatmapLevel(value?.count ?? 0, maxCount)}`}
              endDate={end}
              gutterSize={4}
              monthLabels={MONTH_NAMES}
              showMonthLabels
              showOutOfRangeDays
              showWeekdayLabels
              startDate={start}
              titleForValue={(value) => {
                if (!value) return 'No activity'
                return `${value.date}: ${formatHeatmapValue(value.count)}`
              }}
              transformDayElement={(element) => cloneElement(element, { rx: 3, ry: 3 })}
              values={values}
              weekdayLabels={WEEKDAY_LABELS}
            />
          </div>

          <div className="profile-heatmap-legend">
            <span>Less</span>
            <span className="profile-heatmap-swatch is-level-0" />
            <span className="profile-heatmap-swatch is-level-1" />
            <span className="profile-heatmap-swatch is-level-2" />
            <span className="profile-heatmap-swatch is-level-3" />
            <span className="profile-heatmap-swatch is-level-4" />
            <span>More</span>
          </div>
        </div>
      )}
    </section>
  )
}

export default ProfileActivityHeatmap
