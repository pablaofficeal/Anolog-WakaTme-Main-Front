import FeatureCard from './FeatureCard';

function FeaturesSection() {
    const features = [
        {
            icon: '⚡',
            title: 'Real-time Tracking',
            description: 'Track your coding activity in real-time with our powerful plugin'
        },
        {
            icon: '📊',
            title: 'Detailed Analytics',
            description: 'Get insights into your coding patterns and productivity metrics'
        },
        {
            icon: '🏆',
            title: 'Leaderboards',
            description: 'Compete with other developers and see your ranking'
        },
        {
            icon: '🔒',
            title: 'Privacy First',
            description: 'Your data is encrypted and never shared with third parties'
        }
    ];

    return (
        <section className="features-section">
            <h2>Why Choose Analog WakaTime?</h2>
            <div className="features-grid">
                {features.map((feature, index) => (
                    <FeatureCard
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </div>
        </section>
    );
}

export default FeaturesSection;