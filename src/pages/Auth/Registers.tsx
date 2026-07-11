import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Menu from '../../components/Menu'
import Name from '../../components/forms/registers/Name'
import Email from '../../components/forms/registers/Email'
import Password from '../../components/forms/registers/Password'
import ConfirmPassword from '../../components/forms/registers/ConfirmPassword'
import Checkbox from '../../components/forms/registers/Checs'
import Buttons from '../../components/forms/registers/Buttons'
import OAuthDrawer from '../../components/forms/oauth/OAuthDrawer'
import { getAuthErrorMessage } from '../../lib/getAuthErrorMessage'
import { type OAuthProvider, useAuth } from '../../lib/useAuth'
import { getTurnstileSiteKey } from '../../lib/useApi'
import '../../lib/logo'
import Footer from '../../components/Footer'
import { Turnstile } from '@marsidev/react-turnstile'
import './css/forms.css'
import './css/auth.css'

function Registers() {
    const navigate = useNavigate()
    const location = useLocation()
    const { initOAuth, isAuthenticated, register } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [agreeToPrivacy, setAgreeToPrivacy] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [captchaToken, setCaptchaToken] = useState('')
    const turnstileSiteKey = getTurnstileSiteKey()

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', { replace: true })
        }
    }, [isAuthenticated, navigate])

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const oauthError = getAuthErrorMessage(params)

        if (oauthError) {
            setError(oauthError)
        }
    }, [location.search])

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!name || !email || !password || !confirmPassword) {
            setError('Fill in all fields')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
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

        const result = await register(email.trim(), password, name.trim(), captchaToken)

        if (!result.success) {
            setError(result.error || 'Registration error')
            setIsLoading(false)
            return
        }

        navigate('/dashboard', { replace: true })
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
                        <h1>Register to Analog WakaTime</h1>
                    </div>
                    <OAuthDrawer disabled={isLoading} onSelect={handleOAuth} />

                    <div className="auth-divider">
                        <span className="auth-divider-line" />
                        <span className="auth-divider-text">or</span>
                        <span className="auth-divider-line" />
                    </div>

                    <Name value={name} onChange={setName} disabled={isLoading} />
                    <Email value={email} onChange={setEmail} disabled={isLoading} />
                    <Password value={password} onChange={setPassword} disabled={isLoading} />
                    <ConfirmPassword
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        disabled={isLoading}
                    />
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
                    <p className="form-message">
                        Already registered? <Link to="/login">Login</Link>
                    </p>
                </form>
            </div>
            <Footer />
            </main>
        </>
    )
}

export default Registers