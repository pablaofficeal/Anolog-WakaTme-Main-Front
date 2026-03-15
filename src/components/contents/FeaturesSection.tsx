function FeaturesSection() {
    const features = [
        {
            id: 1,
            title: "Real-Time Activity Tracking",
            description: "Automatic detection and logging of your development activities across all IDEs without any configuration required."
        },
        {
            id: 2,
            title: "Advanced Analytics Dashboard",
            description: "Detailed reports on your programming languages, coding time, and project distribution with interactive visualizations."
        },
        {
            id: 3,
            title: "Team Collaboration",
            description: "Share analytics with your team, track collective progress, and identify opportunities for workflow optimization."
        },
        {
            id: 4,
            title: "VS Code Integration",
            description: "Seamless integration with Visual Studio Code with automatic activity detection and real-time tracking."
        },
        {
            id: 5,
            title: "Security & Privacy",
            description: "Data encryption, GDPR compliance, and protection of your statistical data confidentiality."
        },
        {
            id: 6,
            title: "API & Integrations",
            description: "REST API and webhooks for programmatic access to your data and integration with other tools."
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
