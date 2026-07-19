import FootersText from './contents/footers/FootersText'
import FootersLogo from './contents/footers/FootersLogo'
import FooterTesxt from './contents/footers/FootesTesxt'
import LinkMarketplace from './contents/footers/LinkMarketplace'
import LinkGitHub from './contents/footers/LinkGitHub'
import LinkTelegram from './contents/footers/LinkTelegram'
import LinkPrivacyPolicy from './contents/footers/LinkPrivacyPolicy'
import LinkTermsOfService from './contents/footers/LinkTermsOfService'
import LinkFaq from './contents/footers/LinkFaq'
import BlogLinks from './contents/footers/BlogLinks'
import Discord from './contents/footers/Discord'
import CookiesPolicy from './contents/footers/CookiesPolicy'
import DataPolicy from './contents/footers/DataPolicy'
import ExportDataPolicyLink from './contents/footers/ExportDataPolicyLink'


function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <FootersLogo /> 
            <FooterTesxt />
          </div>
          <nav className="site-footer__nav">
            <LinkMarketplace />
            <LinkGitHub />
            <LinkTelegram />
            <Discord />
            <BlogLinks />
            <LinkPrivacyPolicy />
            <LinkTermsOfService />
            <LinkFaq />
            <CookiesPolicy />
            <DataPolicy />
            <ExportDataPolicyLink />
          </nav>
        </div>
        <div className="site-footer__bottom">
          <FootersText />
        </div>
      </div>
    </footer>
  )
}

export default Footer