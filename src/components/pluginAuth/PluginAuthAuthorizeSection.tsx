import { Turnstile } from '@marsidev/react-turnstile'

type Props = {
  avatarSrc: string
  captchaToken: string
  email: string
  isLoading: boolean
  name: string
  onCaptchaChange: (token: string) => void
  userCode: string
  turnstileSiteKey: string
  onAuthorize: () => void
}

function PluginAuthAuthorizeSection({
  avatarSrc,
  captchaToken,
  email,
  isLoading,
  name,
  onCaptchaChange,
  userCode,
  turnstileSiteKey,
  onAuthorize,
}: Props) {
  return (
    <div className="auth-section">
      <div className="user-info">
        <img src={avatarSrc} alt="Avatar" className="user-avatar" />
        <div className="user-details">
          <span className="user-name">{name || 'User'}</span>
          <span className="user-email">{email || ''}</span>
        </div>
      </div>

      <div className="code-display">
        <span className="code-label">Confirmation code:</span>
        <div className="code-value">{userCode || '—'}</div>
      </div>

      <p className="auth-description">
        Click the button below to grant the VSCode plugin access to your statistics.
      </p>

      {turnstileSiteKey ? (
        <Turnstile
          siteKey={turnstileSiteKey}
          onSuccess={(token) => onCaptchaChange(token)}
          onExpire={() => onCaptchaChange('')}
          onError={() => onCaptchaChange('')}
        />
      ) : (
        <p className="auth-error">Captcha is not configured. Please contact support.</p>
      )}

      <button
        onClick={onAuthorize}
        className="btn btn-primary btn-block"
        disabled={isLoading || !captchaToken || !turnstileSiteKey}
        type="button"
      >
        {!isLoading ? (
          'Confirm authorization'
        ) : (
          <span className="loader-inline">
            <span className="spinner-small" /> Loading...
          </span>
        )}
      </button>
    </div>
  )
}

export default PluginAuthAuthorizeSection