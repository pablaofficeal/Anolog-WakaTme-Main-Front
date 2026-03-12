import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import githubIcon from '../assets/icon/icon-github.png'
import googleIcon from '../assets/icon/icon-google.png'
import flashIcon from '../assets/icon/icon-flash.png'
import { consumePostAuthRedirect, setPostAuthRedirect } from '../lib/postAuthRedirect'
import { apiFetch, getErrorMessage } from '../lib/useApi'
import { type OAuthProvider, useAuth } from '../lib/useAuth'

const getStringField = (value: unknown) => (typeof value === 'string' ? value : '')

const getUserLabel = (user: Record<string, unknown> | null) => {
  if (!user) return { avatar: '', email: '', name: '' }
  return {
    avatar: getStringField(user.avatar),
    email: getStringField(user.email),
    name: getStringField(user.name),
  }
}

function PluginAuth() {
  const location = useLocation()
  const { initOAuth, isAuthenticated, user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [authorized, setAuthorized] = useState(false)

  const userCode = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('code') || ''
  }, [location.search])

  const userLabel = useMemo(() => getUserLabel(user), [user])

  useEffect(() => {
    setError('')
    setAuthorized(false)

    if (!userCode) {
      setError('Confirmation code not found in URL')
    }
  }, [userCode])

  useEffect(() => {
    if (!isAuthenticated) return
    if (!userCode) return

    const storedRedirect = consumePostAuthRedirect()
    const current = `${location.pathname}${location.search}`

    if (storedRedirect && storedRedirect !== current) {
      window.location.replace(storedRedirect)
    }
  }, [isAuthenticated, location.pathname, location.search, userCode])

  const handleOAuth = async (provider: OAuthProvider) => {
    setIsLoading(true)
    setError('')

    try {
      setPostAuthRedirect(`${location.pathname}${location.search}`)
      const result = await initOAuth(provider)
      if (!result.success) {
        setError(result.error || 'Error initializing OAuth')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const authorizePlugin = async () => {
    if (!userCode) {
      setError('Confirmation code is missing')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      await apiFetch('/api/auth/device/authorize', {
        method: 'POST',
        body: JSON.stringify({ user_code: userCode }),
      })

      setAuthorized(true)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to confirm authorization'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span>
              <img
                src={flashIcon}
                alt="logo"
                width={25}
                height={25}
                style={{ margin: '10px' }}
              />
            </span>
            <span>Analog WakaTime</span>
          </Link>
        </div>
      </nav>

      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Authorization plugin</h1>

          {!isAuthenticated ? (
            <div className="auth-section">
              <p className="auth-description">
                For authorization of the plugin VSCode, you need to enter your account.
              </p>

              <div className="oauth-buttons">
                <button
                  onClick={() => handleOAuth('github')}
                  className="btn btn-oauth btn-github"
                  disabled={isLoading}
                  type="button"
                >
                  <img src={githubIcon} alt="GitHub" width={20} height={20} />
                  Login with GitHub
                </button>
                <button
                  onClick={() => handleOAuth('google')}
                  className="btn btn-oauth btn-google"
                  disabled={isLoading}
                  type="button"
                >
                  <img src={googleIcon} alt="Google" width={20} height={20} />
                  Login with Google
                </button>
              </div>

              <div className="auth-divider">
                <span>or</span>
              </div>

              <Link
                to={`/login?redirect=${encodeURIComponent(`${location.pathname}${location.search}`)}`}
                className="btn btn-secondary btn-block"
              >
                Login with email
              </Link>
            </div>
          ) : !authorized && !error ? (
            <div className="auth-section">
              <div className="user-info">
                <img
                  src={userLabel.avatar || flashIcon}
                  alt="Avatar"
                  className="user-avatar"
                />
                <div className="user-details">
                  <span className="user-name">{userLabel.name || 'User'}</span>
                  <span className="user-email">{userLabel.email || ''}</span>
                </div>
              </div>

              <div className="code-display">
                <span className="code-label">Confirmation code:</span>
                <div className="code-value">{userCode || '—'}</div>
              </div>

              <p className="auth-description">
                Click the button below to grant the VSCode plugin access to your statistics.
              </p>

              <button
                onClick={authorizePlugin}
                className="btn btn-primary btn-block"
                disabled={isLoading}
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
          ) : authorized ? (
            <div className="auth-section success-section">
              <div className="success-icon">✓</div>
              <h2 className="success-title">Authorization successful!</h2>
              <p className="auth-description">Now you can close this tab and return to VS Code.</p>
              <button onClick={() => window.close()} className="btn btn-secondary btn-block" type="button">
                Close tab
              </button>
            </div>
          ) : null}

          {error ? <div className="alert alert-error">{error}</div> : null}
        </div>
      </div>
    </div>
  )
}

export default PluginAuth

