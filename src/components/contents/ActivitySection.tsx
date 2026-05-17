import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../lib/useApi';

type HitmapElement = {
  date: string
  value: number
}

type PublicHitmapsResponse = {
  publicHitmaps: HitmapElement[]
}

const getHitmapLevel = (value: number, maxValue: number) => {
  if (value <= 0 || maxValue <= 0) return 0
  const ratio = value / maxValue

  if (ratio <= 0.2) return 1
  if (ratio <= 0.4) return 2
  if (ratio <= 0.7) return 3
  return 4
}

const getDateRange = () => {
  const visibleDays = 365
  const end = new Date()
  const start = new Date(end)
  start.setDate(end.getDate() - (visibleDays - 1))
  return { start, end }
}

function ActivitySection() {
    const [hitmapData, setHitmapData] = useState<HitmapElement[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchPublicHitmaps = useCallback(async () => {
        setIsLoading(true)
        setError(null)

        try {
            const response = await apiFetch<PublicHitmapsResponse>('/api/public-hitmaps')
            if (Array.isArray(response.publicHitmaps)) {
                setHitmapData(response.publicHitmaps)
            } else {
                setHitmapData([])
                setError('Invalid hitmap response')
            }
        } catch (err) {
            console.error('Failed to load public hitmaps', err)
            setHitmapData([])
            setError('Failed to load hitmap data')
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void fetchPublicHitmaps();
    }, [fetchPublicHitmaps]);

    const { start: startDate, end: endDate } = useMemo(() => getDateRange(), [])

    const maxValue = useMemo(
        () => Math.max(0, ...hitmapData.map((item) => item.value)),
        [hitmapData],
    )

    const activeDays = useMemo(
        () => hitmapData.filter((item) => item.value > 0).length,
        [hitmapData],
    )

    const hitmapMap = useMemo(() => {
        const map = new Map<string, number>()
        hitmapData.forEach((item) => {
            if (!item || !item.date) return
            const rawDate = typeof item.date === 'string'
                ? item.date
                : item.date instanceof Date
                ? item.date.toISOString()
                : String(item.date)
            const date = rawDate.slice(0, 10)
            if (!date) return
            map.set(date, Number(item.value) || 0)
        })
        return map
    }, [hitmapData])

    const yearGrid = useMemo(() => {
        const grid: Array<Array<{ date: string; value: number }>> = []
        const current = new Date(startDate)
        let currentWeek: Array<{ date: string; value: number }> = []

        while (current <= endDate) {
            const dateStr = current.toISOString().split('T')[0]
            const value = hitmapMap.get(dateStr) ?? 0

            currentWeek.push({
                date: dateStr,
                value,
            })

            if (current.getDay() === 6 || current.toDateString() === endDate.toDateString()) {
                grid.push(currentWeek)
                currentWeek = []
            }

            current.setDate(current.getDate() + 1)
        }

        if (currentWeek.length > 0) {
            grid.push(currentWeek)
        }

        return grid
    }, [startDate, endDate, hitmapMap])

    return (
        <section className="activity-section">
            <div className="activity-container">
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="section-number">01</span>
                        Activity over the year {activeDays > 0 && `(${activeDays} active days)`}
                    </h2>
                    <div className="heatmap-legend">
                        <span>Less</span>
                        <div className="legend-grid">
                            <div className="legend-cell level-0"></div>
                            <div className="legend-cell level-1"></div>
                            <div className="legend-cell level-2"></div>
                            <div className="legend-cell level-3"></div>
                            <div className="legend-cell level-4"></div>
                        </div>
                        <span>More</span>
                    </div>
                </div>
                {isLoading ? (
                    <div className="loading-state">
                        <p>Loading activity map...</p>
                    </div>
                ) : error ? (
                    <div className="loading-state">
                        <p>{error}</p>
                    </div>
                ) : (
                    <>
                        <div className="hitmap-chart">
                            <div className="hitmap-grid">
                                {yearGrid.map((week, weekIdx) => (
                                    <div key={`week-${weekIdx}`} className="hitmap-week">
                                        {week.map((day, dayIdx) => {
                                            if (!day) return null
                                            const level = getHitmapLevel(day.value, maxValue)
                                            return (
                                                <div
                                                    key={`${weekIdx}-${dayIdx}`}
                                                    className={`hitmap-cell level-${level}`}
                                                    title={`${day.date}: ${day.value}s`}
                                                    data-date={day.date}
                                                />
                                            )
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="days-footer">
                            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

export default ActivitySection;