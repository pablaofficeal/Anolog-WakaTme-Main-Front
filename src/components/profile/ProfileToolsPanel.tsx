import ButtonExportsActivity from '../settings/ButtonExportsActivity'

type Props = {
  apiToken: string
  isGeneratingToken: boolean
  onGenerateToken: () => void
}

function ProfileToolsPanel({ apiToken, isGeneratingToken, onGenerateToken }: Props) {
  return (
    <section className="profile-panel profile-tools-panel">
      <div className="profile-panel-header">
        <div>
          <p className="profile-panel-eyebrow">Tools</p>
          <h2 className="profile-panel-title">Developer access</h2>
          <p className="profile-panel-subtitle">
            Token and export controls for your editor activity data.
          </p>
        </div>
      </div>

      <label className="profile-token-label" htmlFor="profile-api-token">
        API token
      </label>
      <input
        id="profile-api-token"
        value={apiToken || 'Not set'}
        className="profile-token-input"
        disabled
      />
      <p className="profile-form-hint">Use this token to configure the VS Code plugin.</p>

      <div className="profile-tool-actions">
        <button
          type="button"
          onClick={onGenerateToken}
          className="btn btn-secondary profile-token-button"
          disabled={isGeneratingToken}
        >
          {isGeneratingToken ? (
            <span className="profile-inline-loader">
              <span className="profile-spinner" />
              Generating...
            </span>
          ) : (
            'Generate token'
          )}
        </button>
        <ButtonExportsActivity />
      </div>
    </section>
  )
}

export default ProfileToolsPanel
