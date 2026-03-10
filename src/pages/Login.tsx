import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Menu from '../components/Menu'
import Email from '../components/forms/logins/Email'
import Password from '../components/forms/logins/Password'
import Checkbox from '../components/forms/logins/Checs'
import Buttons from '../components/forms/logins/Buttons'
import { useAuth } from '../lib/useAuth'
import '../lib/logo'

function Login() {
    const navigate = useNavigate()
    const { isAuthenticated, login } = useAuth()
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
                    <p className="form-message">
                        No account yet? <Link to="/register">Create one</Link>
                    </p>
                </form>
            </div>
        </>
    )
}

export default Login
