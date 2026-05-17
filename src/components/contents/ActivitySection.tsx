import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../lib/useApi';

type HitmapElement = {
  dayOfWeek: number
  hour: number
  value: number
}

type PublicHitmapsResponse = {
  publicHitmaps: HitmapElement[]
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const HOUR_LABELS = Array.from({ length: 24 }, (_, index) => String(index).padStart(2, '0'))

const getHitmapLevel = (value: number, maxValue: number) => {
  if (value <= 0 || maxValue <= 0) return 0
  const ratio = value / maxValue

  if (ratio <= 0.2) return 1
  if (ratio <= 0.4) return 2
  if (ratio <= 0.7) return 3
  return 4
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

    const maxValue = useMemo(
        () => Math.max(0, ...hitmapData.map((item) => item.value)),
        [hitmapData],
    )

    const activeCells = useMemo(
        () => hitmapData.filter((item) => item.value > 0).length,
        [hitmapData],
    )

    const hitmapMap = useMemo(() => {
        const map = new Map<string, number>()
        hitmapData.forEach((item) => {
            map.set(`${item.dayOfWeek}-${item.hour}`, item.value)
        })
        return map
    }, [hitmapData])

    return (
        <section className="activity-section">
            <div className="activity-container">
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="section-number">01</span>
                        Activity over the year {activeCells > 0 && `(${activeCells} active cells)`}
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
                            <div className="hitmap-hour-labels">
                                <span className="hitmap-hour-label blank" />
                                {HOUR_LABELS.map((hour) => (
                                    <span key={hour} className="hitmap-hour-label">
                                        {hour}
                                    </span>
                                ))}
                            </div>
                            <div className="hitmap-grid">
                                {DAY_LABELS.map((day, dayIndex) => (
                                    <div key={day} className="hitmap-row">
                                        <div className="hitmap-day-label">{day}</div>
                                        {HOUR_LABELS.map((hour, hourIndex) => {
                                            const value = hitmapMap.get(`${dayIndex}-${hourIndex}`) ?? 0
                                            const level = getHitmapLevel(value, maxValue)
                                            return (
                                                <div
                                                    key={`${dayIndex}-${hour}`}
                                                    className={`hitmap-cell level-${level}`}
                                                    title={`${day} ${hour}:00 — ${value}`}
                                                />
                                            )
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="months-footer">
                            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

export default ActivitySection;