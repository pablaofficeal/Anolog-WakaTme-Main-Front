import { Link } from 'react-router-dom';

function CTASection() {
    return (
        <section className="cta-section">
            <div className="cta-content">
                <h2>Ready to Track Your Coding?</h2>
                <p>Join thousands of developers who are already using Analog WakaTime to improve their productivity</p>
                <div className="cta-buttons">
                    <Link to="/register" className="btn btn-primary">
                        Get Started Free
                    </Link>
                    <Link to="/login" className="btn btn-secondary">
                        Sign In
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default CTASection;