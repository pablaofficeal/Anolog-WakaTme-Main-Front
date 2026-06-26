import React from 'react'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/privacy-policy.css'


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
            <li><a href="#data-collection" className='privacy-policy-link'>Information We Collect</a></li>
            <li><a href="#cookies" className='privacy-policy-link'>Cookies and Similar Technologies</a></li>
            <li><a href="#how-we-use" className='privacy-policy-link'>How We Use Your Information</a></li>
            <li><a href="#sharing" className='privacy-policy-link'>Disclosure and Third-Party Sharing</a></li>
            <li><a href="#storage" className='privacy-policy-link'>Data Storage and International Transfers</a></li>
            <li><a href="#retention" className='privacy-policy-link'>Data Retention</a></li>
            <li><a href="#your-rights" className='privacy-policy-link'>Your Rights under GDPR</a></li>
            <li><a href="#security" className='privacy-policy-link'>Data Security</a></li>
            <li><a href="#children" className='privacy-policy-link'>Children's Privacy</a></li>
            <li><a href="#changes" className='privacy-policy-link'>Changes to This Privacy Policy</a></li>
            <li><a href="#contact" className='privacy-policy-link'>Contact Us</a></li>
          </ol>
        </section>

        <section id="data-collection" className="privacy-section">
          <h2>1. Information We Collect</h2>
          <p>
            We follow the principle of data minimization. We collect only the information strictly necessary to provide
            our time-tracking service. <strong>We do not collect any third-party data</strong> from external sources,
            advertising networks, or data brokers.
          </p>

          <h3>1.1 Account Information</h3>
          <ul className="privacy-list">
            <li>Email address and Display Name</li>
            <li>Password (stored solely as a salted cryptographic hash)</li>
          </ul>

          <h3>1.2 Coding Activity Data (via Plugin)</h3>
          <ul className="privacy-list">
            <li>Timestamps and duration of coding sessions</li>
            <li>Project path and project name</li>
            <li>File names, relative file paths, and file extensions</li>
            <li>Programming language / file type</li>
            <li>IDE/editor version and operating system (for compatibility purposes only)</li>
          </ul>

          <h3>1.3 Technical and Usage Data</h3>
          <ul className="privacy-list">
            <li>IP address and User-Agent string (for security and fraud prevention)</li>
            <li>Dashboard interaction logs (self-hosted)</li>
          </ul>

          <p className="privacy-note">
            <strong>Important:</strong> We never collect the actual content of your code, files, or projects — only metadata.
          </p>
        </section>

        <section id="cookies" className="privacy-section">
          <h2>2. Cookies and Similar Technologies</h2>
          <p>
            We use cookies and similar tracking technologies on our website to ensure proper functionality and improve user experience.
          </p>

          <h3>2.1 Essential / Strictly Necessary Cookies</h3>
          <p>
            These cookies are required for the website to function properly. They include <strong>session cookies</strong>
            that maintain your login state so you are not logged out during active use. These cookies are deleted when you close your browser.
          </p>

          <h3>2.2 Telemetry and Functional Cookies</h3>
          <p>
            We set limited telemetry cookies to understand basic usage patterns (e.g., which pages are visited most) and to improve our service.
            These cookies are first-party only and do not track you across other websites.
          </p>

          <p>
            We do not use any third-party cookies, advertising cookies, or cross-site tracking technologies.
          </p>
        </section>

        <section id="how-we-use" className="privacy-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use the collected data exclusively for the following legitimate purposes:</p>
          <ul className="privacy-list">
            <li>Providing and maintaining the Analog WakaTime service</li>
            <li>Generating accurate coding statistics and leaderboards</li>
            <li>Ensuring account security and preventing fraud</li>
            <li>Improving our product through internal, anonymized analytics</li>
            <li>Complying with legal obligations</li>
          </ul>
        </section>

        <section id="sharing" className="privacy-section">
          <h2>4. Disclosure and Third-Party Sharing</h2>
          <p>
            We do not sell, rent, lease, or trade personal data. We do not share your personal information with third parties
            for marketing, advertising, or any commercial purposes. Any disclosure of personal data is strictly limited to the
            following cases and only to the extent necessary:
          </p>
          <ul className="privacy-list">
            <li>To our hosting and infrastructure providers who act as data processors under formal Data Processing Agreements (DPA) compliant with GDPR Article 28</li>
            <li>To competent authorities, courts, or regulators when required by applicable law, court order, or governmental request</li>
            <li>To protect the legitimate interests of Analog WakaTime, enforce our Terms of Service, or defend against legal claims</li>
            <li>In the event of a merger, acquisition, or reorganization, provided that the successor entity agrees to be bound by this Privacy Policy</li>
          </ul>
          <p>
            We ensure that all third-party service providers processing data on our behalf implement adequate technical and organizational measures
            and are contractually bound to process data only on our documented instructions.
          </p>
        </section>

        <section id="storage" className="privacy-section">
          <h2>5. Data Storage and International Transfers</h2>
          <p>
            All personal data processed by Analog WakaTime is stored on secure, private servers physically located
            in <strong>Sweden, European Union</strong>. We maintain full control over our infrastructure and do not rely on
            public cloud providers with broad data sharing arrangements.
          </p>

          <p>
            We do not transfer personal data outside the European Economic Area (EEA) unless such transfer is necessary
            and appropriate safeguards are implemented in full compliance with Chapter V of the GDPR. Where applicable,
            transfers are governed by:
          </p>

          <ul className="privacy-list">
            <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
            <li>Binding Corporate Rules (where relevant)</li>
            <li>or other lawful transfer mechanisms recognized under the GDPR</li>
          </ul>

          <p>
            All data processors and sub-processors acting on our behalf are bound by formal Data Processing Agreements (DPAs)
            compliant with Article 28 of the GDPR. These agreements ensure that processors process personal data only on our
            documented instructions, implement adequate security measures, and maintain confidentiality.
          </p>

          <p>
            We conduct regular reviews and audits of our infrastructure providers to ensure ongoing compliance with GDPR
            requirements, the Swedish Data Protection Act, and industry best practices for data security and protection.
          </p>

          <p className="privacy-note">
            Should the legal framework change, we will take all necessary steps to ensure continued lawful processing and
            storage of your personal data.
          </p>
        </section>

        <section id="retention" className="privacy-section">
          <h2>6. Data Retention</h2>
          <p>
            We retain personal data only for as long as necessary to fulfil the purposes outlined in this Privacy Policy or as required by law.
          </p>
          <ul className="privacy-list">
            <li>Account information (email, display name, hashed password) is retained for the duration of the active account</li>
            <li>Coding activity statistics and technical logs are retained for a maximum of <strong>24 months</strong> from the date of collection, after which they are automatically and irreversibly deleted or anonymized</li>
            <li>Data may be retained longer if required by legal obligation, for the establishment, exercise or defence of legal claims, or with your explicit consent</li>
          </ul>
          <p>
            Upon account deletion, all associated personal data is permanently deleted within 30 days, except where retention is required by law.
          </p>
        </section>

        <section id="your-rights" className="privacy-section">
          <h2>7. Your Rights under GDPR</h2>
          <p>
            In accordance with the General Data Protection Regulation, you have the following rights (subject to applicable legal limitations):
          </p>
          <ul className="privacy-list">
            <li><strong>Right of Access</strong> (Art. 15) to obtain confirmation and a copy of your personal data</li>
            <li><strong>Right to Rectification</strong> (Art. 16) to have inaccurate or incomplete data corrected</li>
            <li><strong>Right to Erasure</strong> ("Right to be Forgotten") (Art. 17) to request deletion of your personal data</li>
            <li><strong>Right to Restriction of Processing</strong> (Art. 18)</li>
            <li><strong>Right to Data Portability</strong> (Art. 20) to receive your data in a structured, commonly used and machine-readable format</li>
            <li><strong>Right to Object</strong> (Art. 21) to object to processing based on legitimate interests</li>
            <li><strong>Right to Withdraw Consent</strong> at any time (where processing is based on consent)</li>
            <li><strong>Right to lodge a complaint</strong> with the Swedish Authority for Privacy Protection (IMY) or your national supervisory authority</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at <a href="mailto:support@analogwakatime.com">support@analogwakatime.com</a>.
            We will respond within one month (extendable in complex cases in accordance with GDPR).
          </p>
        </section>

        <section id="security" className="privacy-section">
          <h2>8. Data Security</h2>
          <p>
            We implement and maintain appropriate technical and organizational measures to ensure a level of security appropriate to the risk,
            including but not limited to:
          </p>
          <ul className="privacy-list">
            <li>Encryption of data in transit (TLS 1.3) and at rest (AES-256)</li>
            <li>Strict access control policies and multi-factor authentication for administrative access</li>
            <li>Regular security audits, penetration testing, and vulnerability assessments</li>
            <li> pseudonymization and data minimization wherever possible</li>
            <li>Incident response procedures and notification mechanisms compliant with GDPR Article 33–34</li>
          </ul>
          <p>
            While we strive to protect your personal data, no security system is impenetrable. We cannot guarantee absolute security,
            but we will notify you and the competent supervisory authority in case of a personal data breach where required by law.
          </p>
        </section>

        <section id="children" className="privacy-section">
          <h2>9. Children's Privacy</h2>
          <p>
            Analog WakaTime is not directed to, nor intended for use by, children under the age of 16.
            We do not knowingly collect, process, or store personal data from children under 16 years of age.
            Our service does not collect date of birth or any other information that would allow us to determine a user's age.
          </p>

          <p>
            We reserve the right to deactivate or block any account if we have reasonable suspicion that the user is under the age of 16.
            Upon such deactivation:
          </p>

          <ul className="privacy-list">
            <li>The account will be immediately deactivated and further data collection will cease</li>
            <li>The user will no longer be able to access the service</li>
          </ul>

          <p>
            If an account is deactivated due to suspected age violation and the user is in fact 16 years or older,
            the user may contact our support team at <a href="mailto:support@analogwakatime.com">support@analogwakatime.com</a>.
            Upon successful age verification, we will reactivate the account.
          </p>

          <p>
            If it is confirmed that the user is under the age of 16, we will permanently and irreversibly delete the account
            and all associated personal data and activity records, except where retention is required by applicable law.
          </p>

          <p>
            We cannot guarantee that a user whose account has been deleted or deactivated will not create a new account.
            If we detect (including through IP address, device fingerprinting, or other technical means) that a previously
            blocked or deleted underage user has created a new account, we reserve the right to unilaterally and immediately
            deactivate and permanently delete such account without prior notice.
          </p>

          <p>
            In cases of suspected underage usage, we may keep the account deactivated for up to <strong>7 business days</strong>.
            If no verifiable parental consent or satisfactory response is received within this period, we will proceed with
            permanent deletion of the account and all associated data.
          </p>

          <p>
            A user under the age of 16 may use the service only with verifiable parental or legal guardian consent.
            If a parent or legal guardian contacts us, verifies their identity, and provides consent, we may, at our sole discretion,
            reactivate the account.
          </p>

          <p>
            This policy is designed to ensure full compliance with applicable data protection laws, including the GDPR.
          </p>
        </section>

        <section id="changes" className="privacy-section">
          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update or revise this Privacy Policy from time to time to reflect changes in our practices, legal requirements,
            or operational needs. The updated version will be posted on this page with a new "Last updated" date.
          </p>
          <p>
            We will make reasonable efforts to notify you of material changes (via email or prominent notice on the website).
            Your continued use of Analog WakaTime after the effective date of the revised policy constitutes your acceptance of the changes.
          </p>
        </section>

        <section className="privacy-section">
          <h2>11. Contact Us</h2>
          <p>
            For any questions, requests regarding your data, or to exercise your GDPR rights, please contact our Data Protection contact:
          </p>
          <p style={{ marginTop: '12px' }}>
            <strong>Email:</strong> <a href="mailto:support@analogwakatime.com" className="privacy-email">
              support@analogwakatime.com
            </a>
          </p>
        </section>
      </div>
      <Footer />
    </>
  )
}

export default PrivacyPolicy