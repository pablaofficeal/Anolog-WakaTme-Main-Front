import { Link } from 'react-router-dom'
import { type OAuthProvider } from '../../lib/useAuth'

type Props = {
  githubIconSrc: string
  googleIconSrc: string
  isLoading: boolean
  loginRedirectUrl: string
  onOAuth: (provider: OAuthProvider) => void
}

function PluginAuthLoginSection({
  githubIconSrc,
  googleIconSrc,
  isLoading,
  loginRedirectUrl,
  onOAuth,
}: Props) {
  return (
    <div className="auth-section">
      <p className="auth-description">
        For authorization of the plugin VSCode, you need to enter your account.
      </p>

      <div className="oauth-buttons">
        <button
          onClick={() => onOAuth('github')}
          className="btn btn-oauth btn-github"
          disabled={isLoading}
          type="button"
        >
          <img src={githubIconSrc} alt="GitHub" width={20} height={20} />
          Login with GitHub
        </button>
        <button
          onClick={() => onOAuth('google')}
          className="btn btn-oauth btn-google"
          disabled={isLoading}
          type="button"
        >
          <img src={googleIconSrc} alt="Google" width={20} height={20} />
          Login with Google
        </button>
      </div>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <Link to={loginRedirectUrl} className="btn btn-secondary btn-block">
        Login with email
      </Link>
    </div>
  )
}

export default PluginAuthLoginSection

