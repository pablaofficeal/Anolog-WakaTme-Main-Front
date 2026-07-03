import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import { cookiesPolicy } from './data/cookies-policy'
// import './css/cookies-policy.css'


const CookiesPolicy: React.FC = () => {
  return (
    <>
      <Menu />
      <main className="cookies-policy-page">
        <header className="cookies-policy-header">
          <h1 className="cookies-policy-title">Cookies Policy</h1>
        </header>
        <section className="cookies-policy-list">
          {cookiesPolicy.map((item) => (
            <article key={item.id} className="cookies-policy-item">
              <h2 className="cookies-policy-question">{item.question}</h2>
              <p className="cookies-policy-answer">{item.answer}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

export default CookiesPolicy