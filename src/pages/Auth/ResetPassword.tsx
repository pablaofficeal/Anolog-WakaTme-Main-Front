import { useLocation } from 'react-router-dom'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import ConfirmPasswordResetForm from '../../components/forms/reset-password/ConfirmPasswordResetForm'
import RequestPasswordResetForm from '../../components/forms/reset-password/RequestPasswordResetForm'
import '../../lib/logo'
import { usePasswordReset } from '../../lib/usePasswordReset'
import '../../assets/css/reset-password-pages.css'
import './css/forms.css'
import './css/auth.css'


function ResetPassword() {
  const location = useLocation()
  const token = new URLSearchParams(location.search).get('token')?.trim() || ''
  const isConfirmMode = token.length > 0
  const {
    confirmPassword,
    confirmReset,
    email,
    isCompleted,
    isSubmitting,
    newPassword,
    requestReset,
    setConfirmPassword,
    setEmail,
    setNewPassword,
    statusMessage,
    statusType,
  } = usePasswordReset(token)

  return (
    <>
      <Menu />
      <div className="reset-password-page">
      <div className='reset-password-title'>
        <h1>{isConfirmMode ? 'Set a New Password' : 'Reset Password'}</h1>
      </div>
      <div className="reset-password-page-content">
        {isConfirmMode ? (
          <ConfirmPasswordResetForm
            confirmPassword={confirmPassword}
            isCompleted={isCompleted}
            isSubmitting={isSubmitting}
            newPassword={newPassword}
            onConfirmPasswordChange={setConfirmPassword}
            onNewPasswordChange={setNewPassword}
            onSubmit={confirmReset}
            statusMessage={statusMessage}
            statusType={statusType}
          />
        ) : (
          <RequestPasswordResetForm
            email={email}
            isSubmitting={isSubmitting}
            onEmailChange={setEmail}
            onSubmit={requestReset}
            statusMessage={statusMessage}
            statusType={statusType}
          />
        )}
      </div>
      <Footer />
      </div>
    </>
  )
}

export default ResetPassword
