import { useEffect, useRef } from 'react';

function UseCasesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    
    const useCases = [
        {
            id: 1,
            title: "Individual Developers",
            description: "Track your personal productivity, identify bottlenecks, and optimize your workflow with detailed analytics and insights.",
            benefits: ["Personal insights", "Goal tracking", "Performance trends"]
        },
        {
            id: 2,
            title: "Development Teams",
            description: "Monitor team productivity without invasive surveillance, distribute work fairly, and identify improvement opportunities.",
            benefits: ["Team analytics", "Resource planning", "Skill assessment"]
        },
        {
            id: 3,
            title: "Tech Leads & Managers",
            description: "Make data-driven decisions with aggregated metrics, estimate project timelines more accurately, and track team performance.",
            benefits: ["Project insights", "Better estimates", "Team monitoring"]
        },
        {
            id: 4,
            title: "Freelance Developers",
            description: "Bill clients based on tracked time, demonstrate productivity with evidence, and improve your time estimates.",
            benefits: ["Hourly billing", "Client reports", "Proof of work"]
        },
        {
            id: 5,
            title: "Remote Companies",
            description: "Understand distributed team dynamics, ensure transparency, and maintain productivity standards across time zones.",
            benefits: ["Remote analytics", "Time zone tracking", "Reporting tools"]
        },
        {
            id: 6,
            title: "Educational Institutions",
            description: "Track student coding activity, provide learning analytics, and evaluate programming skill development progress.",
            benefits: ["Learning analytics", "Progress tracking", "Skill assessment"]
        }
    ]

    useEffect(() => {
        const wrapper = document.querySelector('.sticky-sections-wrapper');
        if (!wrapper) return;
        const wrapperRect = wrapper.getBoundingClientRect();
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    const cardRect = entry.target.getBoundingClientRect();
                    const cardCenterY = cardRect.top - wrapperRect.top + cardRect.height/2;
                    const dot = entry.target.querySelector('.timeline-dot');
                    if (dot) {
                        (dot as HTMLElement).style.top = `${cardCenterY}px`;
                    }
                }
            });
        }, { threshold: 0.1 });

        const cards = sectionRef.current?.querySelectorAll('.usecase-card');
        cards?.forEach(card => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="usecases-section" ref={sectionRef}>
            <div className="usecases-container">
                <div className="section-header animate-on-scroll">
                    <h2 className="section-title">Built for Every Development Scenario</h2>
                    <p className="section-subtitle">From individual developers to large teams, Analog WakaTime adapts to your specific needs</p>
                </div>
                <div className="usecases-grid">
                    {useCases.map((useCase, index) => (
                        <div 
                            key={useCase.id} 
                            className="usecase-card animate-on-scroll"
                            style={{ '--animation-order': index } as React.CSSProperties}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-connector"></div>
                            <div className="usecase-header">
                                <h3 className="usecase-title">{useCase.title}</h3>
                            </div>
                            <p className="usecase-description">{useCase.description}</p>
                            <div className="usecase-benefits">
                                {useCase.benefits.map((benefit, idx) => (
                                    <span key={idx} className="benefit-tag">{benefit}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default UseCasesSection