import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Footer from './components/Footer'
import MainText from './components/contents/MainText'
import MainTesxt from './components/contents/MainTesxt'
import UsersFaqMainText from './components/contents/faq/UsersFaqMainText'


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
        <section className="card">
          <UsersFaqMainText />
        </section>
      </section>
      <Footer />
    </main>
  )
}

export default App