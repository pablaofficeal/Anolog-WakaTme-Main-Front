import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Menu from '../../components/Menu'
import Email from '../../components/forms/logins/Email'
import Password from '../../components/forms/logins/Password'
import Checkbox from '../../components/forms/logins/Checs'
import Buttons from '../../components/forms/logins/Buttons'
import OAuthDrawer from '../../components/forms/oauth/OAuthDrawer'
import { getAuthErrorMessage } from '../../lib/getAuthErrorMessage'
import { type OAuthProvider, useAuth } from '../../lib/useAuth'
import { getTurnstileSiteKey } from '../../lib/useApi'
import '../../lib/logo'
import Footer from '../../components/Footer'
import { Turnstile } from '@marsidev/react-turnstile'
import './css/forms.css'
import './css/auth.css'

function Login() {
    const navigate = useNavigate()
    const location = useLocation()
    const { initOAuth, isAuthenticated, login } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [agreeToPrivacy, setAgreeToPrivacy] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [captchaToken, setCaptchaToken] = useState('')
    const turnstileSiteKey = getTurnstileSiteKey()

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const redirectTarget = params.get('redirect') || '/dashboard'

        if (isAuthenticated) {
            navigate(redirectTarget, { replace: true })
        }
    }, [isAuthenticated, location.search, navigate])

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const oauthError = getAuthErrorMessage(params)

        if (oauthError) {
            setError(oauthError)
        }
    }, [location.search])

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!email || !password) {
            setError('Fill in all fields')
            return
        }

        if (!agreeToPrivacy) {
            setError('Please accept the Privacy Policy')
            return
        }

        if (!captchaToken) {
            setError('Please complete captcha verification')
            return
        }

        setIsLoading(true)
        setError('')

        const result = await login(email.trim(), password, captchaToken)

        if (!result.success) {
            setError(result.error || 'Login error')
            setIsLoading(false)
            return
        }

        const redirectTarget = new URLSearchParams(location.search).get('redirect') || '/dashboard'
        navigate(redirectTarget, { replace: true })
    }

    const handleOAuth = async (provider: OAuthProvider) => {
        setIsLoading(true)
        setError('')

        try {
            const result = await initOAuth(provider)

            if (!result.success) {
                setError(result.error || 'Error initializing authorization')
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <main>
                <Menu />
                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        <div className="form-header">
                            <h1>Login in to Analog WakaTime</h1>
                        </div>
                        <OAuthDrawer disabled={isLoading} onSelect={handleOAuth} />
                        <div className="auth-divider">
                            <span className="auth-divider-line" />
                            <span className="auth-divider-text">or</span>
                            <span className="auth-divider-line" />
                        </div>
                        <Email value={email} onChange={setEmail} disabled={isLoading} />
                        <Password value={password} onChange={setPassword} disabled={isLoading} />
                        <Checkbox
                            checked={agreeToPrivacy}
                            onChange={setAgreeToPrivacy}
                            disabled={isLoading}
                        />
                        {turnstileSiteKey ? (
                            <Turnstile
                                siteKey={turnstileSiteKey}
                                onSuccess={(token) => setCaptchaToken(token)}
                                onExpire={() => setCaptchaToken('')}
                                onError={() => setCaptchaToken('')}
                            />
                        ) : (
                            <p className="form-message form-message-error">
                                Captcha is not configured. Please contact support.
                            </p>
                        )}
                        {error ? <p className="form-message form-message-error">{error}</p> : null}
                        <Buttons
                            disabled={isLoading || !agreeToPrivacy || !captchaToken || !turnstileSiteKey}
                            isLoading={isLoading}
                        />
                        <p className="form-message form-message-inline">
                            Forgot your password? <Link to="/reset-password">Reset it</Link>
                        </p>
                        <p className="form-message">
                            No account yet? <Link to="/register">Create one</Link>
                        </p>
                    </form>
                </div>
                <Footer />
            </main>
        </>
    )
}

export default Login