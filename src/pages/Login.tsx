import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Menu from '../components/Menu'
import Email from '../components/forms/logins/Email'
import Password from '../components/forms/logins/Password'
import Checkbox from '../components/forms/logins/Checs'
import Buttons from '../components/forms/logins/Buttons'
import { type OAuthProvider, useAuth } from '../lib/useAuth'
import '../lib/logo'

const getAuthErrorMessage = (value: string | null) => {
    if (!value) {
        return ''
    }

    if (value === 'missing_data') {
        return 'Telegram authorization data is incomplete'
    }

    if (value === 'no_code') {
        return 'Authorization code not received'
    }

    return value
}

function Login() {
    const navigate = useNavigate()
    const location = useLocation()
    const { initOAuth, isAuthenticated, login } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [agreeToPrivacy, setAgreeToPrivacy] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', { replace: true })
        }
    }, [isAuthenticated, navigate])

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const oauthError = getAuthErrorMessage(params.get('error'))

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

        setIsLoading(true)
        setError('')

        const result = await login(email.trim(), password)

        if (!result.success) {
            setError(result.error || 'Login error')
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
            <Menu />
            <div>
                <h1>Login</h1>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <Email value={email} onChange={setEmail} disabled={isLoading} />
                    <Password value={password} onChange={setPassword} disabled={isLoading} />
                    <Checkbox
                        checked={agreeToPrivacy}
                        onChange={setAgreeToPrivacy}
                        disabled={isLoading}
                    />
                    {error ? <p className="form-message form-message-error">{error}</p> : null}
                    <Buttons disabled={isLoading || !agreeToPrivacy} isLoading={isLoading} />
                    <div className="oauth-section">
                        <div className="oauth-divider">
                            <span>Or continue with</span>
                        </div>
                        <div className="oauth-buttons">
                            <button
                                className="oauth-button oauth-button-github"
                                type="button"
                                disabled={isLoading}
                                onClick={() => {
                                    void handleOAuth('github')
                                }}
                            >
                                GitHub
                            </button>
                            <button
                                className="oauth-button oauth-button-google"
                                type="button"
                                disabled={isLoading}
                                onClick={() => {
                                    void handleOAuth('google')
                                }}
                            >
                                Google
                            </button>
                            <button
                                className="oauth-button oauth-button-telegram"
                                type="button"
                                disabled={isLoading}
                                onClick={() => {
                                    void handleOAuth('telegram')
                                }}
                            >
                                Telegram
                            </button>
                        </div>
                    </div>
                    <p className="form-message">
                        No account yet? <Link to="/register">Create one</Link>
                    </p>
                </form>
            </div>
        </>
    )
}

export default Login
