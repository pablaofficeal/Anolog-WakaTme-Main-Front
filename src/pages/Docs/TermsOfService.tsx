import React from 'react'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/termsofservice.css'
import { termsOfService } from './data/terms-of-service'

const TermsOfService: React.FC = () => {
  return (
    <>
    <main className='main-content'>
      <Menu />
      <div className="privacy-container">
        <h1 className="privacy-header">Terms of Service</h1>
        <p className="privacy-date">Effective Date: March 14, 2026</p>

        <section className="privacy-section">
          <p>
            Welcome to <strong>Analog WakaTime</strong>. By accessing or using our service, you agree to be bound by these Terms.
            If you do not agree to these terms, please do not use the service.
          </p>
        </section>

        <section className="privacy-section">
          <p>
            These Terms of Service ("Terms") govern access to and use of Analog WakaTime,
            including its website, applications, APIs, and related services (collectively, the "Service").
          </p>
          <p>
            By creating an account, accessing, or using the Service, you acknowledge that you have read,
            understood, and agree to be bound by these Terms. If you do not agree to these Terms,
            you must discontinue use of the Service immediately.
          </p>
        </section>
        {termsOfService.map((item) => (
          <section key={item.id} className="privacy-section">
            <h2>{item.question}</h2>
            <p dangerouslySetInnerHTML={{ __html: item.answer }} />
          </section>
        ))}
      </div>
      <Footer />
      </main>
    </>
  )
}

export default TermsOfService