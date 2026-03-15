function HeroSection() {
    return (
        <section className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Welcome to Analog WakaTime
                    </h1>
                    <p className="hero-subtitle">
                        We've been working on a new version of V4 for the last few months, and today I'm happy to introduce it to you.
                    </p>
                    <p className="hero-description">
                        Automatic activity tracking, detailed analytics, and comprehensive insights into your development workflow.
                    </p>
                    <div className="hero-buttons">
                        <a href="/register" className="btn btn-primary">
                            Get Started
                        </a>
                        <a href="/faq" className="btn btn-secondary">
                            Learn More
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default HeroSection
