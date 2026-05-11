import React from 'react';
import Footer from '../components/Footer';
import Menu from '../components/Menu';

const TermsOfService: React.FC = () => {
  return (
    <>
      <Menu />
      <div className="privacy-container">
        <h1 className="privacy-header">Terms of Service</h1>
        <p className="privacy-date">Effective Date: March 14, 2026</p>

        <section className="privacy-section">
          <p>
            Welcome to <strong>Analog Code Monitor</strong>. By accessing or using our service, you agree to be bound by these Terms. 
            If you do not agree to these terms, please do not use the service.
          </p>
        </section>

        <section className="privacy-section">
          <h2>1. Service "AS IS" & Liability</h2>
          <p>
            Analog Code Monitor is provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis. 
            We strive for accuracy, but we do not guarantee that the service will be uninterrupted, error-free, or completely accurate.
          </p>
          <p style={{ marginTop: '10px' }}>
            <strong>Limitation of Liability:</strong> We are not responsible for any loss of data, loss of time-tracking statistics, 
            or any other consequential damages resulting from your use of the service. You use the platform at your own risk.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Acceptable Use Policy</h2>
          <p>
            We believe in developer freedom, but the platform must remain a safe and clean environment. 
            While you are free to manage and share your own coding statistics, the following activities are <strong>strictly prohibited</strong>:
          </p>
          <ul className="privacy-list">
            <li><strong>Illegal Activities:</strong> Any involvement in money laundering, fraudulent schemes, or other illegal financial activities.</li>
            <li><strong>Prohibited Content:</strong> Advertising or promoting gambling (casinos), phishing, or any form of scam.</li>
            <li><strong>Deception:</strong> Attempting to mislead other users, impersonation, or spreading misinformation.</li>
            <li><strong>Platform Abuse:</strong> Any attempt to harm, overload, or gain unauthorized access to our servers or infrastructure.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. User Content & Sharing</h2>
          <p>
            Currently, you can view your personal coding statistics. Future updates will allow you to share these insights with friends. 
            You retain ownership of the data you generate, but you grant us the right to process this data solely to provide the service.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your account immediately, without notice, if we determine 
            that you have violated these Terms or engaged in prohibited conduct.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Governing Law</h2>
          <p>
            These terms are governed by the laws of <strong>Sweden</strong>. Any disputes arising from these terms 
            will be resolved within the jurisdiction of Swedish courts.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Contact</h2>
          <p>Questions about these terms? Reach out to us:</p>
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

export default TermsOfService;