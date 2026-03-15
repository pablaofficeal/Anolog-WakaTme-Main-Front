function StatsSection() {
    const stats = [
        { number: '50K+', label: 'Active Users' },
        { number: '1M+', label: 'Hours Tracked' },
        { number: '100+', label: 'Languages Supported' },
        { number: '24/7', label: 'Support' }
    ];

    return (
        <section className="stats-section">
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                        <div className="stat-number">{stat.number}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default StatsSection;