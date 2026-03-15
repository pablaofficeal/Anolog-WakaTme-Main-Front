import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Footer from './components/Footer'
import MainText from './components/contents/MainText'
import MainTesxt from './components/contents/MainTesxt'
import FeaturesSection from './components/contents/FeaturesSection'
import StatsSection from './components/contents/StatsSection'
import CTASection from './components/contents/CTASection'


function App() {
  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <section className="card">
          <MainText />
        </section>
        <section className="card">
          <MainTesxt />
        </section>
        <FeaturesSection />
        <StatsSection />
        <CTASection />
      </section>
      <Footer />
    </main>
  )
}

export default App