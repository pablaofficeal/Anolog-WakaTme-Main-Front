import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AUTH_COOKIE_MAX_AGE, type AuthUser } from '../../lib/useAuth'
import { apiFetch, getErrorMessage, setCookie } from '../../lib/useApi'
import { consumePostAuthRedirect } from '../../lib/postAuthRedirect'
import './css/forms.css'
import './css/auth.css'

const getIsSecure = () =>
  typeof window !== 'undefined' && window.location.protocol === 'https:'

function AuthCallback() {
  const location = useLocation()
  const [error, setError] = useState('')
  const hasStarted = useRef(false)

  useEffect(() => {
    if (hasStarted.current) {
      return
    }

    hasStarted.current = true

    let isActive = true

    const finalizeAuthorization = async () => {
      const searchParams = new URLSearchParams(location.search)
      const token = searchParams.get('token')
      const redirectParam = searchParams.get('redirect')
      const redirectTarget = redirectParam || consumePostAuthRedirect() || '/dashboard'

      if (!token) {
        if (isActive) {
          setError('Token not received')
        }
        return
      }

      try {
        setCookie('auth_token', token, {
          maxAge: AUTH_COOKIE_MAX_AGE,
          sameSite: 'lax',
          secure: getIsSecure(),
        })

        try {
          const user = await apiFetch<AuthUser>('/api/auth/me')

          setCookie('user', JSON.stringify(user), {
            maxAge: AUTH_COOKIE_MAX_AGE,
            sameSite: 'lax',
            secure: getIsSecure(),
          })
        } catch {
        }

        window.location.replace(redirectTarget)
      } catch (authError) {
        if (isActive) {
          setError(getErrorMessage(authError, 'Error during authorization'))
        }
      }
    }

    void finalizeAuthorization()

    return () => {
      isActive = false
    }
  }, [location.search])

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
        <h1>Authorization successful</h1>
        <p>Saving your session and redirecting...</p>
      </section>
    </main>
  )
}

export default AuthCallback