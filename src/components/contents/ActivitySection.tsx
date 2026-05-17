import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { apiFetch } from '../../lib/useApi';
import type { ActivityDataItem } from '../../lib/useActivityData';
import HeatMap from '@uiw/react-heat-map';

const normalizeApiDate = (value: string) => {
  const normalized = value.trim().slice(0, 10);
  const [year, month, day] = normalized.split('-').map(Number);

  if ([year, month, day].every(Number.isFinite)) {
    return `${year}/${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}`;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return `${parsed.getFullYear()}/${String(parsed.getMonth() + 1).padStart(2, '0')}/${String(parsed.getDate()).padStart(2, '0')}`;
};

function ActivitySection() {
    const [activityData, setActivityData] = useState<Array<{ date: string; count: number }>>([]);
    const [isLoading, setIsLoading] = useState(true);
    const isFetchingRef = useRef(false);

    const fetchYearlyActivity = useCallback(async () => {
        if (isFetchingRef.current) return;
        isFetchingRef.current = true;
        setIsLoading(true);

        try {
            const raw = await apiFetch<unknown[]>('/api/stats/activity?period=year');
            const countsByDate = new Map<string, number>();

            raw.forEach((item) => {
                if (typeof item !== 'object' || !item) return;
                const normalizedDate = normalizeApiDate((item as any).date || '');
                if (!normalizedDate) return;
                
                const value = Number((item as any).value) || 0;
                countsByDate.set(normalizedDate, (countsByDate.get(normalizedDate) || 0) + value);
            });

            const values = Array.from(countsByDate.entries()).map(([date, count]) => {
                // Нормализуем счетчик до 0-4 как в макете
                const maxCount = Math.max(...Array.from(countsByDate.values()), 1);
                const normalized = Math.min(4, Math.ceil((count / maxCount) * 4));
                return { date, count: normalized };
            });

            setActivityData(values);
        } catch (err) {
            console.error('Failed to load yearly activity', err);
        } finally {
            setIsLoading(false);
            isFetchingRef.current = false;
        }
    }, []);

    useEffect(() => {
        void fetchYearlyActivity();
    }, [fetchYearlyActivity]);

    const activeDays = useMemo(() => activityData.filter(item => item.count > 0).length, [activityData]);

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
                ) : (
                    <>
                        <HeatMap
                            value={activityData}
                            className='public-heat-map'
                            startDate={new Date('2026/01/01')}
                            style={{ color: '#ffffff' }}
                            panelColors={{
                                0: '#1a1a1a',
                                1: '#0e375a',
                                2: '#1d4ed8',
                                3: '#4483f6',
                                4: '#22d3ee'
                            }}
                        />
                        <div className="months-footer">
                            <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
                            <span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

export default ActivitySection;