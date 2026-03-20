import SupportSendButton from './SupportSendButton'

type SupportComposerProps = {
  draft: string
  isAuthenticated: boolean
  isSending: boolean
  onDraftChange: (value: string) => void
  onSubmit: () => void
}

function SupportComposer({
  draft,
  isAuthenticated,
  isSending,
  onDraftChange,
  onSubmit,
}: SupportComposerProps) {
  const canSubmit = draft.trim().length > 0 && !isSending

  return (
    <form
      className="support-composer"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <label className="support-composer__label" htmlFor="support-composer-input">
        Message
      </label>
      <textarea
        className="support-composer__textarea"
        id="support-composer-input"
        name="message"
        placeholder={
          isAuthenticated
            ? 'Write the issue, page, and what should have happened.'
            : 'Write the issue and leave your email in the text so support can reply.'
        }
        rows={5}
        value={draft}
        onChange={(event) => {
          onDraftChange(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()

            if (canSubmit) {
              onSubmit()
            }
          }
        }}
      />
      <div className="support-composer__footer">
        <p className="support-composer__hint">
          {isAuthenticated
            ? 'The request is linked to your current account automatically.'
            : 'Guest mode keeps the form open, but support only sees the text you send.'}
        </p>
        <SupportSendButton disabled={!canSubmit} isSending={isSending} />
      </div>
    </form>
  )
}

export default SupportComposer
