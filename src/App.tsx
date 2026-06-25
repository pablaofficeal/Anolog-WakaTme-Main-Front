import { useEffect, useRef } from 'react';
import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Footer from './components/Footer'
import HeroSection from './components/contents/HeroSection'
import FeaturesSection from './components/contents/FeaturesSection'
import StatisticsSection from './components/contents/StatisticsSection'
import UseCasesSection from './components/contents/UseCasesSection'
import CtaSection from './components/contents/CtaSection'
import SupportWidget from './components/support/SupportWidget'
import PublicTimeApi from './components/contents/public/Time'
// import SubHeroSection from './components/contents/SubHeroSection'
// import ActivitySection from './components/contents/ActivitySection'
import AnalyticsSection from './components/contents/AnalyticsSection'
import './assets/css/pizda.css'

function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Анимация для заголовков секций
    const sectionHeaders = document.querySelectorAll('.section-header.animate-on-scroll');
    const headersObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.2 });
    
    sectionHeaders.forEach(header => headersObserver.observe(header));

    // Логика для прогресс-полосы
    const updateProgressLine = () => {
      if (!wrapperRef.current || !progressLineRef.current) return;
      
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Начало обертки относительно окна
      const wrapperTop = wrapperRect.top;
      // Общая высота обертки
      const wrapperHeight = wrapperRect.height;
      
      // Считаем сколько процентов прокрутили через обертку
      if (wrapperTop < windowHeight && wrapperRect.bottom > 0) {
        const scrolled = Math.max(0, windowHeight - wrapperTop);
        const percentage = Math.min(100, (scrolled / wrapperHeight) * 100);
        progressLineRef.current.style.height = `${percentage}%`;
      }
    };

    window.addEventListener('scroll', updateProgressLine);
    updateProgressLine(); // Инициализация при загрузке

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
          <div className="sticky-progress-line" ref={progressLineRef}></div>
          <FeaturesSection />
          <UseCasesSection />
        </div>
        <CtaSection />
      </section>
      <SupportWidget />
      <Footer />
    </main>
  );
}

export default App