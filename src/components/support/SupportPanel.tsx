import { type SupportMessage } from '../../lib/useSupportChat'
import SupportComposer from './SupportComposer'
import SupportMessageList from './SupportMessageList'
import SupportPanelHeader from './SupportPanelHeader'

type SupportPanelProps = {
  draft: string
  error: string | null
  isAuthenticated: boolean
  isLoadingHistory: boolean
  isSending: boolean
  messages: SupportMessage[]
  onClose: () => void
  onDraftChange: (value: string) => void
  onSubmit: () => void
  userEmail: string
  userName: string
}

function SupportPanel({
  draft,
  error,
  isAuthenticated,
  isLoadingHistory,
  isSending,
  messages,
  onClose,
  onDraftChange,
  onSubmit,
  userEmail,
  userName,
}: SupportPanelProps) {
  return (
    <div
      aria-labelledby="support-panel-title"
      aria-modal="true"
      className="support-widget-shell"
      role="dialog"
    >
      <button
        aria-label="Close support chat"
        className="support-widget-backdrop"
        type="button"
        onClick={onClose}
      />
      <aside className="support-widget-panel" id="support-widget-panel">
        <SupportPanelHeader
          isAuthenticated={isAuthenticated}
          onClose={onClose}
          userEmail={userEmail}
          userName={userName}
        />
        <div className="support-panel-body">
          {error ? <div className="support-error-banner">{error}</div> : null}
          <SupportMessageList
            isAuthenticated={isAuthenticated}
            isLoading={isLoadingHistory}
            messages={messages}
          />
        </div>
        <SupportComposer
          draft={draft}
          isAuthenticated={isAuthenticated}
          isSending={isSending}
          onDraftChange={onDraftChange}
          onSubmit={onSubmit}
        />
      </aside>
    </div>
  )
}

export default SupportPanel
