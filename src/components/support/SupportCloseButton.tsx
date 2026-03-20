type SupportCloseButtonProps = {
  onClick: () => void
}

function SupportCloseButton({ onClick }: SupportCloseButtonProps) {
  return (
    <button
      aria-label="Close support chat"
      className="support-close-button"
      type="button"
      onClick={onClick}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M6.53 5.47a.75.75 0 0 1 1.06 0L12 9.88l4.41-4.4a.75.75 0 1 1 1.06 1.05L13.06 10.94l4.4 4.41a.75.75 0 1 1-1.05 1.06L12 12l-4.41 4.41a.75.75 0 1 1-1.06-1.06l4.4-4.4-4.4-4.42a.75.75 0 0 1 0-1.06" />
      </svg>
    </button>
  )
}

export default SupportCloseButton
