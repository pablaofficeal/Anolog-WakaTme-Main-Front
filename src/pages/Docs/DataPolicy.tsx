import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/data-policy.css'

import { dataPolicy } from './data/data-policy'

const DataPolicy: React.FC = () => {
  return (
    <>
      <Menu />
      <main className="data-policy-page">
        <header className="data-policy-header">
          <h1 className="data-policy-title">Data Policy</h1>
        </header>
        <section className="data-policy-list">
          {dataPolicy.map((item) => (
            <article key={item.id} className="data-policy-item">
              <h2 className="data-policy-question">{item.question}</h2>
              <div dangerouslySetInnerHTML={{ __html: item.answer }} />
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

export default DataPolicy