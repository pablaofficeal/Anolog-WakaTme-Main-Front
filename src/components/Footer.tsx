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
            <span className="site-footer__logo">Analog WakaTime</span>
            <p className="site-footer__tagline">
              Track your coding activity.<br />Stay focused. Ship more.
            </p>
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
          <span>© {new Date().getFullYear()} Analog WakaTime. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
