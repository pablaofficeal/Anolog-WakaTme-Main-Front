import React from 'react'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/privacy-policy.css'
import { privacyPolicy } from './data/privacy-policy'

const PrivacyPolicy: React.FC = () => {
  const lastUpdated = "May 21, 2026"

  return (
    <>
      <Menu />
      <div className="privacy-container">
        <h1 className="privacy-header">Privacy Policy</h1>
        <p className="privacy-date">Last updated: {lastUpdated}</p>

        <section className="privacy-section">
          <p>
            This Privacy Policy governs the collection, use, storage, and disclosure of personal information by
            <strong>Analog WakaTime</strong> ("we", "us", "our" or "Analog WakaTime"), operated by Analog WakaTime.
            We are committed to protecting your privacy in full compliance with the EU General Data Protection Regulation (GDPR),
            the Swedish Data Protection Act (Dataskyddslagen 2018:218), and other applicable data protection laws.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Table of Contents</h2>
          <ol className="privacy-toc">
            {privacyPolicy.map((item) => (
              <li key={item.id}>
                <a href={`#section-${item.id}`} className='privacy-policy-link'>
                  {item.question}
                </a>
              </li>
            ))}
          </ol>
        </section>

        {privacyPolicy.map((item) => (
          <section key={item.id} id={`section-${item.id}`} className="privacy-section">
            <h2>{item.question}</h2>
            <div dangerouslySetInnerHTML={{ __html: item.answer }} />
          </section>
        ))}
      </div>
      <Footer />
    </>
  )
}

export default PrivacyPolicy