function AnalyticsSection() {
    const languages = [
        { name: "TypeScript", percentage: 42, color: "primary" },
        { name: "Python", percentage: 28, color: "secondary" },
        { name: "Rust", percentage: 18, color: "tertiary" },
        { name: "Go", percentage: 12, color: "default" }
    ];

    const weeklyHeights = [60, 85, 40, 95, 70, 55, 30];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const barColors = ["primary", "secondary", "primary", "tertiary", "primary", "secondary", "primary"];

    return (
        <section className="analytics-section">
            <div className="analytics-container">
                <div className="languages-column">
                    <div className="column-header">
                        <span className="section-number">02</span>
                        <h3 className="column-title">Programming Languages</h3>
                    </div>
                    <div className="languages-list">
                        {languages.map((lang, idx) => (
                            <div key={idx} className="language-item">
                                <div className="language-header">
                                    <span className="language-name">{lang.name}</span>
                                    <span className={`language-percentage ${lang.color}`}>{lang.percentage}%</span>
                                </div>
                                <div className="language-bar-container">
                                    <div 
                                        className={`language-bar ${lang.color}`}
                                        style={{ width: `${lang.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="trends-column">
                    <div className="column-header">
                        <span className="section-number">03</span>
                        <h3 className="column-title">Weekly Trends</h3>
                    </div>
                    <div className="trends-chart">
                        <div className="chart-bars">
                            {weeklyHeights.map((height, idx) => (
                                <div 
                                    key={idx} 
                                    className={`chart-bar ${barColors[idx]}`}
                                    style={{ height: `${height}%` }}
                                ></div>
                            ))}
                        </div>
                        <div className="chart-labels">
                            {days.map((day, idx) => (
                                <span key={idx} className="day-label">{day}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AnalyticsSection;