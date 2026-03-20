type SupportLauncherButtonProps = {
  isOpen: boolean
  onClick: () => void
}

function SupportLauncherButton({ isOpen, onClick }: SupportLauncherButtonProps) {
  return (
    <button
      aria-controls="support-widget-panel"
      aria-expanded={isOpen}
      aria-label="Open support chat"
      className="support-launcher-button"
      type="button"
      onClick={onClick}
    >
      <span aria-hidden="true" className="support-launcher-button__icon">
        <svg viewBox="0 0 24 24">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H11l-4.4 4.08A.75.75 0 0 1 5.35 18.5V15H6.5A2.5 2.5 0 0 1 4 12.5z" />
        </svg>
      </span>
      <span className="support-launcher-button__copy">
        <span className="support-launcher-button__label">Support</span>
        <span className="support-launcher-button__hint">Open side chat</span>
      </span>
    </button>
  )
}

export default SupportLauncherButton
