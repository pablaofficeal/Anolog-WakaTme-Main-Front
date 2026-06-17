import React from 'react'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'

const TermsOfService: React.FC = () => {
  return (
    <>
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
          <p style={{ marginTop: '10px' }}>
            By creating an account, accessing, or using the Service, you acknowledge that you have read,
            understood, and agree to be bound by these Terms. If you do not agree to these Terms,
            you must discontinue use of the Service immediately.
          </p>
        </section>

        <section className="privacy-section">
          <h2>1. Eligibility</h2>

          <p>
            The Service is intended for individuals who are at least sixteen (16) years of age.
          </p>

          <p style={{ marginTop: '10px' }}>
            By creating an account or using the Service, you represent and warrant that:
          </p>

          <ul className="privacy-list">
            <li>You are at least sixteen (16) years old; or</li>
            <li>
              You have obtained any consent required by applicable law from a parent or legal guardian.
            </li>
            <li>
              You have the legal capacity to enter into a binding agreement and comply with these Terms.
            </li>
          </ul>

          <p style={{ marginTop: '10px' }}>
            If Analog WakaTime becomes aware of, receives information regarding, or reasonably suspects
            a violation of this section, we reserve the right to suspend, restrict, deactivate,
            or permanently terminate the account in accordance with our Privacy Policy.
          </p>
        </section>
        <section className="privacy-section">
          <h2>2. User Accounts</h2>
          <p>
            Access to the Service may require authentication through supported third-party providers,
            including but not limited to GitHub, Google, Telegram, and any additional authentication
            methods introduced in the future.
          </p>
          <p style={{ marginTop: '10px' }}>
            You are solely responsible for maintaining the security of your account and any credentials
            associated with it.
          </p>
          <p style={{ marginTop: '10px' }}>
            We reserve the right to refuse registration, restrict access, suspend functionality,
            or terminate accounts where reasonably necessary to protect the Service, its users,
            or its infrastructure.
          </p>
        </section>

        <section className="privacy-section">
          <h2>3. Acceptable Use</h2>
          <p>
            You agree not to use the Service:
          </p>
          <ul className="privacy-list">
            <li>For any unlawful purpose.</li>
            <li>To engage in fraudulent, deceptive, or misleading conduct.</li>
            <li>To promote or facilitate money laundering, phishing, scams, or other illegal financial activities.</li>
            <li>To impersonate any individual or entity.</li>
            <li>To interfere with, disrupt, damage, or gain unauthorized access to the Service.</li>
            <li>To bypass security measures or technical restrictions.</li>
            <li>To use automated systems in a manner that negatively impacts the Service.</li>
          </ul>
          <p style={{ marginTop: '10px' }}>
            Violation of this section may result in immediate suspension or termination of access without notice.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. User Data and Statistics</h2>
          <p>
            The Service processes coding activity statistics and account-related information solely
            for the purpose of providing its functionality.
          </p>
          <p style={{ marginTop: '10px' }}>
            Unless explicitly stated otherwise, coding statistics and account-related information
            are private and accessible only to the account holder and authorized administrators
            responsible for operating the Service.
          </p>
          <p style={{ marginTop: '10px' }}>
            You retain ownership of your data. By using the Service, you grant us a limited right
            to process, store, and display such data solely as necessary to provide the Service.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Account Deletion</h2>
          <p>
            Users may request deletion of their accounts through the Service.
          </p>
          <p style={{ marginTop: '10px' }}>
            Upon submission of a deletion request, the account may be placed in a pending deletion state.
            Personal data associated with the account will be permanently deleted within thirty (30) days,
            except where retention is required by applicable law.
          </p>
          <p style={{ marginTop: '10px' }}>
            During the pending deletion period, access to the account may be restricted or disabled.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Availability of the Service</h2>
          <p>
            The Service is provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis.
          </p>
          <p style={{ marginTop: '10px' }}>
            We do not guarantee that the Service will be uninterrupted, error-free, secure,
            or continuously available.
          </p>
          <p style={{ marginTop: '10px' }}>
            We reserve the right to modify, suspend, discontinue, replace, or remove any part
            of the Service at any time without liability.
          </p>
        </section>

        <section className="privacy-section">
          <h2>7. Disclaimer of Warranties</h2>
          <p>
            To the maximum extent permitted by applicable law, all warranties, representations,
            and conditions, whether express, implied, statutory, or otherwise, are expressly disclaimed,
            including warranties of merchantability, fitness for a particular purpose,
            non-infringement, accuracy, reliability, and availability.
          </p>
          <p style={{ marginTop: '10px' }}>
            Use of the Service is entirely at your own risk.
          </p>
        </section>

        <section className="privacy-section">
          <h2>8. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, Analog WakaTime and its operator
            shall not be liable for any direct, indirect, incidental, consequential, special,
            exemplary, or punitive damages arising out of or relating to:
          </p>
          <ul className="privacy-list">
            <li>Use of or inability to use the Service.</li>
            <li>Loss of data.</li>
            <li>Loss of coding statistics.</li>
            <li>Loss of productivity.</li>
            <li>Loss of revenue, profits, business opportunities, or goodwill.</li>
            <li>Service interruptions.</li>
            <li>Unauthorized access to user accounts or information.</li>
          </ul>
          <p style={{ marginTop: '10px' }}>
            These limitations apply regardless of the legal theory under which liability is asserted.
          </p>
        </section>

        <section className="privacy-section">
          <h2>9. Future Paid Features</h2>
          <p>
            The Service is currently provided free of charge.
          </p>
          <p style={{ marginTop: '10px' }}>
            We reserve the right to introduce paid features, subscriptions, premium functionality,
            or other monetization mechanisms in the future.
          </p>
          <p style={{ marginTop: '10px' }}>
            Any such offerings may be governed by additional terms and pricing information presented
            at the time they become available.
          </p>
        </section>

        <section className="privacy-section">
          <h2>10. Changes to the Service and These Terms</h2>
          <p>
            We may modify, update, replace, or amend these Terms at any time.
          </p>
          <p style={{ marginTop: '10px' }}>
            Updated versions will be published through the Service and become effective on the date specified.
          </p>
          <p style={{ marginTop: '10px' }}>
            Continued use of the Service after changes become effective constitutes acceptance
            of the updated Terms.
          </p>
        </section>

        <section className="privacy-section">
          <h2>11. Suspension and Termination</h2>

          <p>
            Analog WakaTime reserves the right to suspend, restrict, deactivate, or terminate
            access to the Service at any time, with or without prior notice, where reasonably necessary
            to protect the Service, its users, comply with applicable law, enforce these Terms,
            investigate abuse, or maintain the security and integrity of the platform.
          </p>

          <p style={{ marginTop: '10px' }}>
            Accounts suspected of violating age restrictions, security requirements,
            or acceptable use provisions may be temporarily restricted while the matter
            is reviewed in accordance with our Privacy Policy and internal procedures.
          </p>
        </section>

        <section className="privacy-section">
          <h2>12. Independent Project</h2>
          <p>
            Analog WakaTime is an independent project and is not affiliated with, endorsed by,
            sponsored by, or otherwise associated with WakaTime or its operators.
          </p>
          <p style={{ marginTop: '10px' }}>
            Any references to third-party products, services, trademarks, or trade names remain
            the property of their respective owners.
          </p>
        </section>

        <section className="privacy-section">
          <h2>13. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of Sweden.
          </p>
          <p style={{ marginTop: '10px' }}>
            Any dispute arising out of or relating to these Terms or the use of the Service shall
            be subject to the exclusive jurisdiction of the competent courts of Sweden.
          </p>
        </section>

        <section className="privacy-section">
          <h2>14. Contact Information</h2>
          <p>
            Questions regarding these Terms may be submitted to:
          </p>
          <p style={{ marginTop: '10px' }}>
            <a href="mailto:support@analogwakatime.com" className="privacy-email">
              support@analogwakatime.com
            </a>
          </p>
          <p style={{ marginTop: '10px' }}>
            Legal inquiries may be initiated through the Service support channels and will be handled
            through the appropriate administrative process.
          </p>
        </section>
      </div>
      <Footer />
    </>
  )
}

export default TermsOfService