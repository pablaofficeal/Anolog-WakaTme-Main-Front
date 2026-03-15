import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Footer from './components/Footer'
import HeroSection from './components/contents/HeroSection'
import FeaturesSection from './components/contents/FeaturesSection'
import StatisticsSection from './components/contents/StatisticsSection'
import UseCasesSection from './components/contents/UseCasesSection'
import CtaSection from './components/contents/CtaSection'


function App() {
  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <HeroSection />
        <FeaturesSection />
        <StatisticsSection />
        <UseCasesSection />
        <CtaSection />
      </section>
      <Footer />
    </main>
  )
}

export default App