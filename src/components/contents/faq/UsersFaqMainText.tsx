function UsersFaqMainText() {
    return (
        <section className="faq">
            <h2>FAQ</h2>
            <div className="faq-item">
                <p className="faq-question">1. What is Analog Code Monitor?</p>
                <p className="faq-answer">
                    Analog Code Monitor is a developer activity tracking platform that analyzes your coding time,
                    programming languages, and productivity statistics.
                </p>
            </div>

            <div className="faq-item">
                <p className="faq-question">2. Is this project open source?</p>
                <p className="faq-answer">
                    No. The project is not open source. and you can use plugins on the open source version.
                </p>
            </div>

            <div className="faq-item">
                <p className="faq-question">3. Do I need an account to use the dashboard?</p>
                <p className="faq-answer">
                    Yes. You need to create an account or sign in using one of the supported OAuth providers
                    to access your dashboard and statistics.
                </p>
            </div>

        </section>
    );
}

export default UsersFaqMainText
