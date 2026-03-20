type SupportEmptyStateProps = {
  isAuthenticated: boolean
}

function SupportEmptyState({ isAuthenticated }: SupportEmptyStateProps) {
  return (
    <div className="support-empty-state">
      <div className="support-empty-state__icon">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5.78l-3.7 3.42a.75.75 0 0 1-1.27-.55V16H7a3 3 0 0 1-3-3zm3-1.5A1.5 1.5 0 0 0 5.5 6v7A1.5 1.5 0 0 0 7 14.5h.75a.75.75 0 0 1 .75.75v2.03l2.72-2.51a.75.75 0 0 1 .51-.2H17A1.5 1.5 0 0 0 18.5 13V6A1.5 1.5 0 0 0 17 4.5z" />
        </svg>
      </div>
      <h3>No messages yet</h3>
      <p>
        Describe what happened, where it broke, and what result you expected.
      </p>
      <p className="support-empty-state__hint">
        {isAuthenticated
          ? 'Your account id will be attached automatically.'
          : 'You are sending as guest, so include your email in the message body.'}
      </p>
    </div>
  )
}

export default SupportEmptyState
