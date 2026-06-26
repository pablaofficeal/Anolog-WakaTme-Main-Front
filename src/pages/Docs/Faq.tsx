import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import { faq } from './data/faq'
import './css/faq.css'


const FAQ: React.FC = () => {
  return (
    <>
      <Menu />
      <main className="faq-page">
        <header className="faq-header">
          <h1 className="faq-title">FAQ</h1>
        </header>
        <section className="faq-list">
          {faq.map((item) => (
            <article key={item.id} className="faq-item">
              <h2 className="faq-question">{item.question}</h2>
              <p className="faq-answer">{item.answer}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

export default FAQ