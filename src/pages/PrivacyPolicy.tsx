import React from 'react';
import Footer from '../components/Footer'
import Menu from '../components/Menu'


const PrivacyPolicy: React.FC = () => {
  const lastUpdated = "March 14, 2026";

  return (
    <>
      <Menu />
      <div className="privacy-container">
        <h1 className="privacy-header">Privacy Policy</h1>
        <p className="privacy-date">Last updated: {lastUpdated}</p>

        <section className="privacy-section">
          <p>
            This Privacy Policy explains how <strong>Analog Code Monitor</strong> collects, uses, and protects your information.
            As a tool built by developers for developers, we prioritize transparency and data security in compliance with the GDPR.
          </p>
        </section>

        <section className="privacy-section">
          <h2>1. Data Collection</h2>
          <p>We collect only the data necessary to provide accurate time-tracking and maintain account security:</p>

          <span className="privacy-subtitle">A. Personal Information</span>
          <ul className="privacy-list">
            <li>Email address and Display Name.</li>
            <li>Password (stored only as a secure cryptographic hash).</li>
          </ul>

          <span className="privacy-subtitle">B. Editor Statistics (via Plugin)</span>
          <ul className="privacy-list">
            <li>Coding activity timestamps and durations.</li>
            <li>Project names, file types, and extensions.</li>
            <li>IDE version and operating system details.</li>
          </ul>

          <span className="privacy-subtitle">C. Technical Logs</span>
          <ul className="privacy-list">
            <li>IP address and User Agent (collected for security monitoring and fraud prevention).</li>
            <li>Website visit logs and dashboard interaction data.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>2. Storage and Infrastructure</h2>
          <div className="privacy-highlight">
            <strong>Centralized Management:</strong> All data is stored and processed on our private infrastructure.
            Analog Code Monitor does not use a self-hosted or decentralized data model.
          </div>
          <p>
            Our servers are located in <strong>Sweden</strong>, complying with the General Data Protection Regulation (GDPR) and the Swedish Data Protection Act (Dataskyddslagen).
          </p>
        </section>

        <section className="privacy-section">
          <h2>3. Internal Analytics & Cookies</h2>
          <ul className="privacy-list">
            <li>
              <strong>Essential Cookies:</strong> Required for user authentication and session management.
            </li>
            <li>
              <strong>Proprietary Analytics:</strong> We use internal, self-hosted tools for usage statistics.
              We do not share your data with third-party advertising or analytics companies (e.g., Google Analytics).
            </li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>4. Retention and Your Rights</h2>
          <p>
            Account data is kept as long as the account is active. Detailed statistics and logs are retained for
            <strong> up to 24 months</strong> before being purged or anonymized.
          </p>
          <p style={{ marginTop: '15px' }}>
            In accordance with the <strong>General Data Protection Regulation (GDPR)</strong>, you have the following rights:
          </p>
          <ul className="privacy-list">
            <li><strong>Right of Access (Article 15):</strong> You have the right to request a copy of the personal data we hold about you.</li>
            <li><strong>Right to Rectification (Article 16):</strong> You may request to correct inaccurate or incomplete data.</li>
            <li><strong>Right to Erasure / "Right to be Forgotten" (Article 17):</strong> You have the right to request the deletion of your account and data.</li>
            <li><strong>Right to Data Portability (Article 20):</strong> You may request your data in a structured, commonly used format.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>5. Contact Support</h2>
          <p>For privacy inquiries or to exercise your data rights, please contact us at:</p>
          <p style={{ marginTop: '10px' }}>
            <a href="mailto:support@analogcode-monitor.com" className="privacy-email">
              support@analogcode-monitor.com
            </a>
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;