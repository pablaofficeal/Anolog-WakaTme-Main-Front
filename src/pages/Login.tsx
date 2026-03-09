import React from 'react'
import Menu from '../components/Menu'
import Email from '../components/forms/logins/Email'
import Password from '../components/forms/logins/Password'
import Checkbox from '../components/forms/logins/Checs'
import Buttons from '../components/forms/logins/Buttons'
import '../lib/logo'

function Registers() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
    }
    return (
    <>
    <Menu />
        <div>
            <h1>Login</h1>
        </div>
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <Email />
                <Password />
                <Checkbox />
                <Buttons />
            </form>
        </div>
    </>
    )
}
export default Registers
