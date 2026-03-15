function StatisticsSection() {
    const stats = [
        {
            id: 1,
            value: "50",
            label: "Active Developers",
            description: "Using the platform actively"
        },
        {
            id: 2,
            value: "100%",
            label: "VS Code Support",
            description: "Full integration and tracking capability"
        },
        {
            id: 3,
            value: "2.4K+",
            label: "Hours Tracked",
            description: "Accurate development analytics"
        },
        {
            id: 4,
            value: "99.9%",
            label: "Service Availability",
            description: "Reliable infrastructure"
        },
        {
            id: 5,
            value: "100%",
            label: "Data Privacy",
            description: "Encryption and protection"
        },
        {
            id: 6,
            value: "Open",
            label: "Source Code",
            description: "Partially open on GitHub"
        }
    ];

    return (
        <section className="statistics-section">
            <div className="statistics-container">
                <div className="section-header">
                    <h2 className="section-title">Trusted by Developers Worldwide</h2>
                    <p className="section-subtitle">Developers choose Analog WakaTime for professional tracking and understanding of their productivity</p>
                </div>
                <div className="statistics-grid">
                    {stats.map((stat) => (
                        <div key={stat.id} className="statistic-card">
                            <div className="stat-value-large">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                            <div className="stat-sublabel">{stat.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default StatisticsSection;
