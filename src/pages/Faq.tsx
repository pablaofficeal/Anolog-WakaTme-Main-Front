import React from 'react';
import Footer from '../components/Footer';
import Menu from '../components/Menu';

const FAQ: React.FC = () => {
  return (
    <>
      <Menu />
      <div className="privacy-container">
        <h1 className="privacy-header">System Info / FAQ</h1>
        <p className="privacy-date">Everything you need to know about Analog Code Monitor. Initializing...</p>

        <div className="faq-list">
          
          <div className="faq-item">
            <p className="faq-question">What is Analog Code Monitor?</p>
            <p className="faq-answer">
              A high-performance developer activity tracking platform. We analyze your heartbeat from the IDE 
              to build precise productivity metrics.
            </p>
          </div>

          <div className="faq-item" style={{ animationDelay: '0.1s' }}>
            <p className="faq-question">Is this project Open Source?</p>
            <p className="faq-answer">
              The core engine is <strong>Proprietary</strong>. However, we maintain 100% compatibility 
              with open-source plugins, giving you total freedom in how you send your data.
            </p>
          </div>

          <div className="faq-item" style={{ animationDelay: '0.2s' }}>
            <p className="faq-question">Where is my data located?</p>
            <p className="faq-answer">
              Encrypted and stored in our Swedish data center. <strong>Strict GDPR compliance.</strong> 
              No third-party cloud leaks, no sell-outs.
            </p>
          </div>

          <div className="faq-item" style={{ animationDelay: '0.3s' }}>
            <p className="faq-question">How to manage my account?</p>
            <p className="faq-answer">
              Full control via dashboard. For total data purge, ping us at: 
              <a href="mailto:support@analogcode-monitor.com" className="privacy-email" style={{marginLeft: '8px'}}>
                support@analogcode-monitor.com
              </a>
            </p>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default FAQ;