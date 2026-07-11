import { useEffect, useRef } from 'react';
import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Footer from './components/Footer'
import HeroSection from './components/contents/HeroSection'
import FeaturesSection from './components/contents/FeaturesSection'
import StatisticsSection from './components/contents/StatisticsSection'
import UseCasesSection from './components/contents/UseCasesSection'
import TimelineImageSection from './components/contents/TimelineImageSection'
import SupportWidget from './components/support/SupportWidget'
import PublicTimeApi from './components/contents/public/Time'
// import SubHeroSection from './components/contents/SubHeroSection'
// import ActivitySection from './components/contents/ActivitySection'
import AnalyticsSection from './components/contents/AnalyticsSection'
import './assets/css/pizda.css'
import './assets/models/css/premium-home.css'
import './assets/models/css/features-section.css'

function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionHeaders = document.querySelectorAll('.section-header.animate-on-scroll');
    const headersObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.2 });
    
    sectionHeaders.forEach(header => headersObserver.observe(header));

    const updateProgressLine = () => {
      if (!wrapperRef.current || !progressLineRef.current) return;
      
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const wrapperTop = wrapperRect.top;
      const wrapperHeight = wrapperRect.height;
      
      if (wrapperTop < windowHeight && wrapperRect.bottom > 0) {
        const scrolled = Math.max(0, windowHeight - wrapperTop);
        const percentage = Math.min(100, (scrolled / wrapperHeight) * 100);
        progressLineRef.current.style.height = `${percentage}%`;
      }
    };

    window.addEventListener('scroll', updateProgressLine);
    updateProgressLine();

    return () => window.removeEventListener('scroll', updateProgressLine);
  }, []);

  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <HeroSection />
        <PublicTimeApi />
        <AnalyticsSection />
        <StatisticsSection />
        <div className="sticky-sections-wrapper" ref={wrapperRef}>
          <div className="timeline-line-bg"></div>
          <div className="sticky-progress-line" ref={progressLineRef}></div>
          <FeaturesSection />
          <UseCasesSection />
          <TimelineImageSection />
        </div>
      </section>
      <SupportWidget />
      <Footer />
    </main>
  );
}

export default App