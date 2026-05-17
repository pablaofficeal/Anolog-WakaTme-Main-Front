import { cloneElement, useMemo } from 'react'
import CalendarHeatmap from 'react-calendar-heatmap'
import type { ActivityDataItem } from '../../lib/useActivityData'
import '../../assets/css/dashboard-hitmap.css'
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']
const HEATMAP_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'] as const
type HeatmapValue = {
    count: number
    date: string
}

type Props = {
    data: ActivityDataItem[]
    error: string
    isLoading: boolean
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

const getDateRange = () => {
    const visibleDays = 374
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

function DashboardHitMap({ data, error, isLoading }: Props) {
    const { end, start } = useMemo(() => getDateRange(), [])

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

    const activeDays = useMemo(() => values.filter((item) => item.count > 0).length, [values])
    const maxCount = useMemo(
        () => values.reduce((currentMax, item) => Math.max(currentMax, item.count), 0),
        [values],
    )

    return (
        <section className="dashboard-hitmap-section">
            <div className="dashboard-hitmap-heading">
                <div>
                    <h2 className="dashboard-hitmap-summary">{activeDays} active days in the last year</h2>
                </div>
            </div>

            {error ? (
                <div className="dashboard-hitmap-state">
                    <p>{error}</p>
                </div>
            ) : isLoading ? (
                <div className="dashboard-hitmap-state">
                    <p>Loading coding heatmap...</p>
                </div>
            ) : data.length === 0 ? (
                <div className="dashboard-hitmap-state">
                    <p>No activity data yet.</p>
                </div>
            ) : (
                <div className="dashboard-hitmap-shell">
                    <div className="dashboard-hitmap-container">
                        <div className="dashboard-hitmap-scroll">
                            <CalendarHeatmap
                                classForValue={() => ''}
                                endDate={end}
                                gutterSize={4}
                                monthLabels={MONTH_NAMES}
                                showMonthLabels
                                showOutOfRangeDays={false}
                                showWeekdayLabels
                                startDate={start}
                                titleForValue={(value) => {
                                    if (!value) return 'No activity'
                                    return `${value.date}: ${formatHeatmapValue(value.count)}`
                                }}
                                transformDayElement={(element, value) => {
                                    const level = getHeatmapLevel(value?.count ?? 0, maxCount)
                                    return cloneElement(element, {
                                        rx: 3,
                                        ry: 3,
                                        style: { fill: HEATMAP_COLORS[level] }
                                    })
                                }}
                                values={values}
                                weekdayLabels={WEEKDAY_LABELS}
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default DashboardHitMap
