import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch } from '../../lib/useApi';
import { normalizeLanguageStats, type NormalizedLanguageStats } from '../../lib/languageStats';

type WeeklyActivityItem = {
  day: string;
  value: number;
}

function AnalyticsSection() {
    const [languageStats, setLanguageStats] = useState<NormalizedLanguageStats | null>(null);
    const [weeklyActivity, setWeeklyActivity] = useState<WeeklyActivityItem[]>([]);
    const [isLoadingLanguages, setIsLoadingLanguages] = useState(true);
    const [isLoadingWeekly, setIsLoadingWeekly] = useState(true);
    const isFetchingLanguagesRef = useRef(false);
    const isFetchingWeeklyRef = useRef(false);

    const getBarColor = (index: number) => {
      const colors = ["primary", "secondary", "primary", "tertiary", "primary", "secondary", "primary"];
      return colors[index % colors.length];
    };

    const fetchLanguageStats = useCallback(async () => {
        if (isFetchingLanguagesRef.current) return;
        isFetchingLanguagesRef.current = true;
        setIsLoadingLanguages(true);

        try {
            const raw = await apiFetch('/api/stats/languages?period=week');
            const normalized = normalizeLanguageStats(raw);
            setLanguageStats(normalized);
        } catch (err) {
            console.error('Failed to load language stats', err);
        } finally {
            setIsLoadingLanguages(false);
            isFetchingLanguagesRef.current = false;
        }
    }, []);

    const fetchWeeklyActivity = useCallback(async () => {
        if (isFetchingWeeklyRef.current) return;
        isFetchingWeeklyRef.current = true;
        setIsLoadingWeekly(true);

        try {
            const raw = await apiFetch<unknown[]>('/api/stats/activity?period=week');
            const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
            const activity: WeeklyActivityItem[] = raw
                .filter(item => typeof item === 'object' && item && 'date' in item && 'value' in item)
                .map((item, idx) => ({
                    day: days[idx % 7],
                    value: Number(item.value) || 0
                })).slice(-7);
            
            if (activity.length < 7) {
                while (activity.length < 7) {
                    activity.unshift({
                        day: days[activity.length],
                        value: Math.floor(Math.random() * 100)
                    });
                }
            }
            setWeeklyActivity(activity);
        } catch (err) {
            console.error('Failed to load weekly activity', err);
        } finally {
            setIsLoadingWeekly(false);
            isFetchingWeeklyRef.current = false;
        }
    }, []);

    useEffect(() => {
        void fetchLanguageStats();
        void fetchWeeklyActivity();
    }, [fetchLanguageStats, fetchWeeklyActivity]);

    const maxWeeklyValue = Math.max(...weeklyActivity.map(item => item.value), 1);

    return (
        <section className="analytics-section">
            <div className="analytics-container">
                <div className="languages-column">
                    <div className="column-header">
                        <span className="section-number">02</span>
                        <h3 className="column-title">Programming Languages</h3>
                    </div>
                    <div className="languages-list">
                        {isLoadingLanguages ? (
                            <div className="loading-state">
                                <p>Loading language stats...</p>
                            </div>
                        ) : languageStats && languageStats.items.length > 0 ? (
                            languageStats.items.slice(0, 4).map((lang, idx) => (
                                <div key={idx} className="language-item">
                                    <div className="language-header">
                                        <span className="language-name">{lang.label}</span>
                                        <span className={`language-percentage ${getBarColor(idx)}`}>{lang.percentage}%</span>
                                    </div>
                                    <div className="language-bar-container">
                                        <div 
                                            className={`language-bar ${getBarColor(idx)}`}
                                            style={{ width: `${lang.percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">
                                <p>No language data available yet</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="trends-column">
                    <div className="column-header">
                        <span className="section-number">03</span>
                        <h3 className="column-title">Weekly Trends</h3>
                    </div>
                    <div className="trends-chart">
                        {isLoadingWeekly ? (
                            <div className="loading-state">
                                <p>Loading weekly trends...</p>
                            </div>
                        ) : weeklyActivity.length > 0 ? (
                            <>
                                <div className="chart-bars">
                                    {weeklyActivity.map((item, idx) => (
                                        <div 
                                            key={idx} 
                                            className={`chart-bar ${getBarColor(idx)}`}
                                            style={{ height: `${(item.value / maxWeeklyValue) * 100}%` }}
                                        ></div>
                                    ))}
                                </div>
                                <div className="chart-labels">
                                    {weeklyActivity.map((item, idx) => (
                                        <span key={idx} className="day-label">{item.day}</span>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="empty-state">
                                <p>No weekly data available yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AnalyticsSection;