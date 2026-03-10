import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Menu from '../components/Menu'
import Name from '../components/forms/registers/Name'
import Email from '../components/forms/registers/Email'
import Password from '../components/forms/registers/Password'
import ConfirmPassword from '../components/forms/registers/ConfirmPassword'
import Checkbox from '../components/forms/registers/Checs'
import Buttons from '../components/forms/registers/Buttons'
import { useAuth } from '../lib/useAuth'
import '../lib/logo'

function Registers() {
    const navigate = useNavigate()
    const { isAuthenticated, register } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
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

        setIsLoading(true)
        setError('')

        const result = await register(email.trim(), password, name.trim())

        if (!result.success) {
            setError(result.error || 'Registration error')
            setIsLoading(false)
            return
        }

        navigate('/dashboard', { replace: true })
    }

    return (
        <>
            <Menu />
            <div>
                <h1>Register</h1>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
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
                    {error ? <p className="form-message form-message-error">{error}</p> : null}
                    <Buttons disabled={isLoading || !agreeToPrivacy} isLoading={isLoading} />
                    <p className="form-message">
                        Already registered? <Link to="/login">Login</Link>
                    </p>
                </form>
            </div>
        </>
    )
}

export default Registers
