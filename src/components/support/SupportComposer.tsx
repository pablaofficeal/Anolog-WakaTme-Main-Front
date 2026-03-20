import { useEffect, useRef } from 'react'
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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const canSubmit = draft.trim().length > 0 && !isSending

  useEffect(() => {
    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = '0px'

    const nextHeight = Math.min(Math.max(textarea.scrollHeight, 44), 96)

    textarea.style.height = `${nextHeight}px`
    textarea.style.overflowY = textarea.scrollHeight > 96 ? 'auto' : 'hidden'
  }, [draft])

  return (
    <form
      className="support-composer"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <div className="support-composer__row">
        <textarea
          ref={textareaRef}
          className="support-composer__textarea"
          id="support-composer-input"
          name="message"
          placeholder={
            isAuthenticated
              ? 'Describe the issue'
              : 'Describe the issue and add your email'
          }
          rows={1}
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
        <SupportSendButton disabled={!canSubmit} isSending={isSending} />
      </div>
      <p className="support-composer__meta">Enter to send. Shift + Enter for a new line.</p>
    </form>
  )
}

export default SupportComposer
