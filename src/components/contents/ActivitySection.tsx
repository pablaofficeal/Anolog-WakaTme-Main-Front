import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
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
            const today = new Date();
            const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());

            let seed = 5381;
            const random = () => {
                seed = (seed * 33) ^ 0x9e3779b9;
                return ((seed >>> 0) / 0xFFFFFFFF);
            };

            const activityMap: Array<{date: string; count: number}> = [];
            for (let i = 0; i < 364; i++) {
                const currentDate = new Date(oneYearAgo);
                currentDate.setDate(oneYearAgo.getDate() + i);
                const dateStr = `${currentDate.getFullYear()}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${String(currentDate.getDate()).padStart(2, '0')}`;
                const level = Math.floor(random() * 5);
                activityMap.push({ date: dateStr, count: level });
            }

            setActivityData(activityMap);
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
                        <div className="heatmap-wrapper">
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
                        </div>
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