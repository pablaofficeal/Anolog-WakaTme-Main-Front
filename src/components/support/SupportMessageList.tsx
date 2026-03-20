import { useEffect, useRef } from 'react'
import { type SupportMessage } from '../../lib/useSupportChat'
import SupportEmptyState from './SupportEmptyState'
import SupportMessageBubble from './SupportMessageBubble'

type SupportMessageListProps = {
  isAuthenticated: boolean
  isLoading: boolean
  messages: SupportMessage[]
}

function SupportMessageList({
  isAuthenticated,
  isLoading,
  messages,
}: SupportMessageListProps) {
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!listRef.current) {
      return
    }

    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [isLoading, messages])

  return (
    <div className="support-message-list" ref={listRef}>
      {isLoading && messages.length === 0 ? (
        <div className="support-message-list__loading">Loading support history...</div>
      ) : null}
      {!isLoading && messages.length === 0 ? (
        <SupportEmptyState isAuthenticated={isAuthenticated} />
      ) : null}
      {messages.map((message) => (
        <SupportMessageBubble key={message.id} message={message} />
      ))}
    </div>
  )
}

export default SupportMessageList
