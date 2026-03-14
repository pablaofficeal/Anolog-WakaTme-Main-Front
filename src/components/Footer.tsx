import FootersText from './contents/footers/FootersText'
import FootersLogo from './contents/footers/FootersLogo'
import FooterTesxt from './contents/footers/FootesTesxt'

const footerLinks = [
  {
    href: 'https://marketplace.visualstudio.com/items?itemName=pablaofficeals.analog-wakatime',
    label: 'VS Code Marketplace',
  },
  {
    href: 'https://github.com/analog-wakatime/Anolog-WakaTme-Plugin',
    label: 'GitHub',
  },
  {
    href: 'https://t.me/analogwakatime',
    label: 'Telegram',
  },
  {
    href: '/privacy-policy',
    label: 'Privacy Policy',
  },
  {
    href: '/terms-of-service',
    label: 'Terms of Service',
  },
]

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
            {footerLinks.map((link) => (
              <a
                className="site-footer__link"
                href={link.href}
                key={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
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
