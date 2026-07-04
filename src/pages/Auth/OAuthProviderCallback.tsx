import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  handleOAuthProviderCallback,
  handleTelegramOAuthCallback,
  type OAuthProvider,
} from '../../lib/useAuth'
import './css/forms.css'
import './css/auth.css'

const providerLabels: Record<OAuthProvider, string> = {
  github: 'GitHub',
  google: 'Google',
  telegram: 'Telegram',
}

const isOAuthProvider = (value: string | undefined): value is OAuthProvider =>
  value === 'github' || value === 'google' || value === 'telegram'

function OAuthProviderCallback() {
  const location = useLocation()
  const { provider } = useParams()
  const [error, setError] = useState('')
  const hasStarted = useRef(false)

  useEffect(() => {
    if (hasStarted.current) {
      return
    }

    hasStarted.current = true

    if (!isOAuthProvider(provider)) {
      setError('Unsupported authorization provider')
      return
    }

    const searchParams = new URLSearchParams(location.search)
    const result =
      provider === 'telegram'
        ? handleTelegramOAuthCallback(searchParams)
        : handleOAuthProviderCallback(provider, searchParams)

    if (!result.success) {
      window.location.replace(`/login?error=${encodeURIComponent(result.error)}`)
    }
  }, [location.search, provider])

  if (error) {
    return (
      <main className="auth-callback">
        <section className="auth-callback-card">
          <div className="error-icon">!</div>
          <h1>Authorization error</h1>
          <p>{error}</p>
          <Link className="auth-callback-link" to="/login">
            Return to login
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-callback">
      <section className="auth-callback-card">
        <div className="spinner-large" />
        <h1>Processing authorization</h1>
        <p>
          Finishing {isOAuthProvider(provider) ? providerLabels[provider] : 'provider'} sign-in...
        </p>
      </section>
    </main>
  )
}

export default OAuthProviderCallback