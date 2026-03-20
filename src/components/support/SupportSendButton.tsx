type SupportSendButtonProps = {
  disabled: boolean
  isSending: boolean
}

function SupportSendButton({ disabled, isSending }: SupportSendButtonProps) {
  return (
    <button
      aria-label={isSending ? 'Sending message' : 'Send message'}
      className="support-send-button"
      disabled={disabled}
      title={isSending ? 'Sending' : 'Send'}
      type="submit"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M20.72 3.28a.75.75 0 0 0-.79-.17l-16 6.5a.75.75 0 0 0 .06 1.42l6.06 1.84 1.84 6.06a.75.75 0 0 0 1.42.06l6.5-16a.75.75 0 0 0-.09-.71M11.38 12.62 6.3 11.08l10.3-4.18zm1.54 5.08-1.54-5.08 5.38-5.38z" />
      </svg>
    </button>
  )
}

export default SupportSendButton
