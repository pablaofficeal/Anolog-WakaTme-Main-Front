function CtaSection() {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <div className="cta-content">
                    <h2 className="cta-title">Ready to Boost Your Productivity</h2>
                    <p className="cta-subtitle">Join developers who use data to optimize and understand their work better</p>
                    <div className="cta-buttons">
                        <a href="/register" className="btn btn-primary btn-large">
                            Get Started for Free
                        </a>
                        <a href="/faq" className="btn btn-secondary btn-large">
                            View FAQ
                        </a>
                    </div>
                </div>
                <div className="cta-features">
                    <div className="cta-feature-item">
                        <span className="cta-feature-icon">✓</span>
                        <span>No credit card required</span>
                    </div>
                    <div className="cta-feature-item">
                        <span className="cta-feature-icon">✓</span>
                        <span>Quick registration</span>
                    </div>
                    <div className="cta-feature-item">
                        <span className="cta-feature-icon">✓</span>
                        <span>Full support included</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CtaSection;
