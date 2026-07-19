import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/export-data.css'

import { exportDataPolicy } from './data/export-data-policy'

const ExportDataPolicy: React.FC = () => {
  return (
    <>
      <Menu />
      <main className="export-data-policy-page">
        <header className="export-data-policy-header">
          <h1 className="export-data-policy-title">Export Data Policy</h1>
          <p className="export-data-policy-description">When I export my data, I agree to this export policy.</p>
        </header>
        <section className="export-data-policy-list">
          {exportDataPolicy.map((item) => (
            <article key={item.id} className="export-data-policy-item">
              <h2 className="export-data-policy-question">{item.question}</h2>
              <div dangerouslySetInnerHTML={{ __html: item.answer }} />
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

export default ExportDataPolicy