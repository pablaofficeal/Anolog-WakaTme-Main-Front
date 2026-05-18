import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch } from '../../lib/useApi';
import { normalizeLanguageStats, type NormalizedLanguageStats } from '../../lib/languageStats';

type LanguageResponseItem = {
  language: string;
  count: number;
  percentage: number;
}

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
            const raw = await apiFetch<any>('/api/public-language');
            if (raw.publicLanguage) {
                const barColors = ['#4483f6', '#22d3ee', '#c084fc', '#ffffff99']; // Цвета из твоего макета
                if (Array.isArray(raw.publicLanguage)) {
                     const validLanguages = (raw.publicLanguage as LanguageResponseItem[]).slice(0,4);
                     const normalized = validLanguages.map((lang: LanguageResponseItem, idx: number) => ({
                           label: lang.language || String(lang),
                           percentage: lang.percentage || 0,
                           color: barColors[idx] || '#ffffff99',
                           value: lang.count || 0,
                           severity: 'info'
                       }));
                       setLanguageStats({
                           items: normalized,
                           rawCount: raw.publicLanguage.length,
                           skippedCount: Math.max(0, raw.publicLanguage.length - 4),
                           source: 'languages' as const,
                           totalValue: normalized.reduce((sum: number, item: { percentage: number }) => sum + item.percentage, 0)
                       });
                 }
            }
        } catch (err) {
            console.error('Failed to load public language stats', err);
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
            // Используем значения из макета, как в твоем HTML
            const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
            const heights = [60, 85, 40, 95, 70, 55, 30]; // Значения высот баров из твоей верстки
            const activity: WeeklyActivityItem[] = days.map((day, idx) => ({
                day,
                value: heights[idx]
            }));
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