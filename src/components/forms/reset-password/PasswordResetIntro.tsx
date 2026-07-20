type Props = {
  isConfirmMode: boolean
}

function PasswordResetIntro({ isConfirmMode }: Props) {
  return (
    <div className="form-copy">
      <div className='reset-password-title'>
        <h1>{isConfirmMode ? 'Set a New Password' : 'Reset Password'}</h1>
      </div>
    </div>
  )
}

export default PasswordResetIntro
