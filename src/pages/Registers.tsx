import React from 'react'
import Menu from '../components/Menu'
import Name from '../components/forms/registers/Name'
import Email from '../components/forms/registers/Email'
import Password from '../components/forms/registers/Password'
import ConfirmPassword from '../components/forms/registers/ConfirmPassword'
import Checkbox from '../components/forms/registers/Checs'
import Buttons from '../components/forms/registers/Buttons'
import '../lib/logo'

function Registers() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
    }
    return (
    <>
    <Menu />
        <div>
            <h1>Register</h1>
        </div>
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <Name />
                <Email />
                <Password />
                <ConfirmPassword />
                <Checkbox />
                <Buttons />
            </form>
        </div>
    </>
    )
}
export default Registers
