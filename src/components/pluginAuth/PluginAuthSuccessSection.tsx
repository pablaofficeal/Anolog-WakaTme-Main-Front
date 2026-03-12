type Props = {
  onClose: () => void
}

function PluginAuthSuccessSection({ onClose }: Props) {
  return (
    <div className="auth-section success-section">
      <div className="success-icon">✓</div>
      <h2 className="success-title">Authorization successful!</h2>
      <p className="auth-description">Now you can close this tab and return to VS Code.</p>
      <button onClick={onClose} className="btn btn-secondary btn-block" type="button">
        Close tab
      </button>
    </div>
  )
}

export default PluginAuthSuccessSection

