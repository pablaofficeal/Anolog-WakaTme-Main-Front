function FeaturesSection() {
    const features = [
        {
            id: 1,
            title: "Seamless Activity Tracking",
            description: "Zero-config background logging for your entire workflow. Focus on your code while we capture every milestone automatically."
        },
        {
            id: 2,
            title: "Deep Code Analytics",
            description: "Visualize your productivity trends, language distribution, and project timelines with high-fidelity interactive dashboards."
        },
        {
            id: 3,
            title: "Team Workflow Sync",
            description: "Align your team with shared performance metrics. Identify bottlenecks and optimize collective delivery cycles in real-time."
        },
        {
            id: 4,
            title: "Multi-IDE Support",
            description: "Full native integration for VS Code, JetBrains, Cursor, and Antigravity. Experience lightning-fast sync across your entire setup."
        },
        {
            id: 5,
            title: "Privacy by Design",
            description: "Enterprise-grade encryption and full GDPR compliance. Your data is strictly confidential and protected by industry-leading protocols."
        },
        {
            id: 6,
            title: "Developer-First API",
            description: "Build custom workflows with robust REST APIs and webhooks. Seamlessly push your data to any third-party tool or internal dashboard."
        }
    ];

    return (
        <section className="features-section">
            <div className="features-container">
                <div className="section-header">
                    <h2 className="section-title">Powerful Features for Developers</h2>
                    <p className="section-subtitle">Everything you need to understand and optimize your development workflow</p>
                </div>
                <div className="features-grid">
                    {features.map((feature) => (
                        <div key={feature.id} className="feature-card">
                            <div className="feature-icon">
                                <span>{String(feature.id).padStart(2, '0')}</span>
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
