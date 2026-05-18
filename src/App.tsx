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
import SubHeroSection from './components/contents/SubHeroSection'
import ActivitySection from './components/contents/ActivitySection'
import AnalyticsSection from './components/contents/AnalyticsSection'
import './assets/css/pizda.css'

function App() {
  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <HeroSection />
        <PublicTimeApi />
        <SubHeroSection />
        <ActivitySection />
        <AnalyticsSection />
        <StatisticsSection />
        <FeaturesSection />
        <UseCasesSection />
        <CtaSection />
      </section>
      <SupportWidget />
      <Footer />
    </main>
  );
}

export default App