import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../lib/useApi';

type HitmapElement = {
    date: string
    value: number
}

type PublicHitmapsResponse = {
    publicHitmaps: HitmapElement[]
}

const getDateRange = () => {
    const visibleDays = 365
    const end = new Date()
    const start = new Date(end)
    start.setDate(end.getDate() - (visibleDays - 1))
    return { start, end }
}
const HEATMAP_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'] as const

function ActivitySection() {
    const [hitmapData, setHitmapData] = useState<HitmapElement[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchPublicHitmaps = useCallback(async () => {
        setIsLoading(true)
        setError(null)

        try {
            const response = await apiFetch<PublicHitmapsResponse>('/api/public-hitmaps')
            if (Array.isArray(response?.publicHitmaps)) {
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

    // Находим максимальное значение, чтобы правильно распределить цвета по уровням
    const maxCount = useMemo(() => {
        if (hitmapData.length === 0) return 0;
        return Math.max(...hitmapData.map(item => item.value), 0);
    }, [hitmapData]);

    const hitmapMap = useMemo(() => {
        const map = new Map<string, number>()
        hitmapData.forEach((item) => {
            if (!item || !item.date) return
            // Так как в типе HitmapElement date — это string, берем ее напрямую
            const date = item.date.slice(0, 10)
            if (!date) return
            map.set(date, Number(item.value) || 0)
        })
        return map
    }, [hitmapData])

    const activeDays = useMemo(
        () => hitmapData.filter((item) => item.value > 0).length,
        [hitmapData],
    )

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

    // Функция для определения индекса цвета (от 0 до 4)
    const getColorLevel = (value: number, max: number): number => {
        if (value <= 0 || max <= 0) return 0;
        // Распределяем значения по 4 уровням яркости (1, 2, 3, 4)
        const percentage = value / max;
        if (percentage <= 0.25) return 1;
        if (percentage <= 0.5) return 2;
        if (percentage <= 0.75) return 3;
        return 4;
    };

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
                            <div className="legend-box-zero"></div>
                            <div className="legend-box-one"></div>
                            <div className="legend-box-two"></div>
                            <div className="legend-box-three"></div>
                            <div className="legend-box-four"></div>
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
                                            const val = day.value
                                            const colorLevel = getColorLevel(val, maxCount)
                                            
                                            return (
                                                <div
                                                    key={`${weekIdx}-${dayIdx}`}
                                                    className="hitmap-day"
                                                    title={`${day.date}: ${val}s`}
                                                    data-value={val}
                                                    style={{ 
                                                        backgroundColor: HEATMAP_COLORS[colorLevel],
                                                        borderRadius: '3px' // замена rx/ry для div
                                                    }}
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