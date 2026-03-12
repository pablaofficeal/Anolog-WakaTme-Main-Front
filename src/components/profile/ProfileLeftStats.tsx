type Props = {
  activeDays: number
  apiToken: string
  generatingToken: boolean
  onGenerateToken: () => void
  todayWorkedText: string
}

function ProfileLeftStats({
  activeDays,
  apiToken,
  generatingToken,
  onGenerateToken,
  todayWorkedText,
}: Props) {
  return (
    <>
      <div className="profile-left-stat">
        <p className="profile-left-stat-label">Active Days:</p>
        <p className="profile-left-stat-value">{activeDays}</p>
      </div>
      <div className="profile-left-stat">
        <p className="profile-left-stat-label">Today Worked:</p>
        <p className="profile-left-stat-value">{todayWorkedText}</p>
      </div>
      <div className="profile-left-stat profile-left-stat-last">
        <p className="profile-left-stat-label">API Token</p>
        <input value={apiToken || 'Not set'} className="profile-token-input" disabled />
        <p className="profile-form-hint">Use this token to configure the VS Code plugin</p>
        <button
          type="button"
          onClick={onGenerateToken}
          className="btn btn-secondary profile-token-button"
          disabled={generatingToken}
        >
          {generatingToken ? (
            <span className="profile-inline-loader">
              <span className="profile-spinner" />
            </span>
          ) : (
            'Generate token'
          )}
        </button>
      </div>
    </>
  )
}

export default ProfileLeftStats

