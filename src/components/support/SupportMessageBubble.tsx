import { type SupportMessage } from '../../lib/useSupportChat'

type SupportMessageBubbleProps = {
  message: SupportMessage
}

const formatMessageTime = (value: string) => {
  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Just now'
  }

  return new Intl.DateTimeFormat(undefined, {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
  }).format(parsedDate)
}

function SupportMessageBubble({ message }: SupportMessageBubbleProps) {
  const authorLabel = message.role === 'user' ? 'You' : 'System'
  const metaParts = [formatMessageTime(message.createdAt)]

  if (message.state === 'sending') {
    metaParts.push('Sending...')
  }

  if (message.state === 'error') {
    metaParts.push('Not delivered')
  }

  return (
    <article className={`support-message support-message--${message.role}`}>
      <div className="support-message__bubble">
        <p>{message.body}</p>
      </div>
      <div className="support-message__meta">
        <span className="support-message__author">{authorLabel}</span>
        <span className="support-message__dot" />
        <span>{metaParts.join(' · ')}</span>
      </div>
    </article>
  )
}

export default SupportMessageBubble
