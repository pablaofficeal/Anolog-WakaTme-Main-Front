import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import { faq } from './data/faq'
import './css/faq.css'


const FAQ: React.FC = () => {
  return (
    <>
      <Menu />
      <div className="faq-list">
        {faq.map((item, index) => (
          <div
            key={item.id}
            className="faq-item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <p className="faq-question">{item.question}</p>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </div>
      <Footer />
    </>
  )
}

export default FAQ