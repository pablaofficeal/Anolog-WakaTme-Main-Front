import SupportCloseButton from './SupportCloseButton'
import SupportStatusBadge from './SupportStatusBadge'

type SupportPanelHeaderProps = {
  isAuthenticated: boolean
  onClose: () => void
  userEmail: string
  userName: string
}

function SupportPanelHeader({
  isAuthenticated,
  onClose,
  userEmail,
  userName,
}: SupportPanelHeaderProps) {
  const subtitle = isAuthenticated
    ? `Signed in as ${userName}${userEmail ? ` · ${userEmail}` : ''}`
    : 'Guest mode. Leave your email inside the message if you want a reply.'

  return (
    <header className="support-panel-header">
      <div className="support-panel-header__identity">
        <div className="support-panel-header__avatar" aria-hidden="true">
          <span>AW</span>
          <span className="support-panel-header__presence" />
        </div>
        <div className="support-panel-header__copy">
          <p className="support-panel-header__eyebrow">Support inbox</p>
          <div className="support-panel-header__title-row">
            <h2 id="support-panel-title">Need help?</h2>
            <div className="support-panel-header__badges">
              <SupportStatusBadge
                label={isAuthenticated ? 'Account linked' : 'Guest mode'}
                tone="accent"
              />
              <SupportStatusBadge label="Ticket intake" />
            </div>
          </div>
          <p className="support-panel-header__subtitle">{subtitle}</p>
        </div>
      </div>
      <SupportCloseButton onClick={onClose} />
    </header>
  )
}

export default SupportPanelHeader
