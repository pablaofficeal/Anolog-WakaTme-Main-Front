import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/cookies-policy.css'
import { cookiesPolicy } from './data/cookies-policy'

const CookiesPolicy: React.FC = () => {
  const lastUpdated = "June 15, 2026"

  return (
    <>
      <Menu />
      <div className="cookies-container">
        <h1 className="cookies-header">Cookie Policy</h1>
        <p className="cookies-date">Last updated: {lastUpdated}</p>

        <section className="cookies-section">
          <p>
            This Cookie Policy explains how Analog WakaTime ("we", "us", "our") collects and uses data through cookie files and similar technologies on our website. We collect minimal, necessary telemetry to improve our service and ensure proper functionality of all platform features.
          </p>
        </section>

        <section className="cookies-section">
          <h2>Table of Contents</h2>
          <ol className="cookies-toc">
            {cookiesPolicy.map((item) => (
              <li key={item.id}>
                <a href={`#section-${item.id}`} className='cookies-policy-link'>
                  {item.question}
                </a>
              </li>
            ))}
          </ol>
        </section>

        {cookiesPolicy.map((item) => (
          <section key={item.id} id={`section-${item.id}`} className="cookies-section">
            <h2>{item.question}</h2>
            <div dangerouslySetInnerHTML={{ __html: item.answer }} />
          </section>
        ))}
      </div>
      <Footer />
    </>
  )
}

export default CookiesPolicy