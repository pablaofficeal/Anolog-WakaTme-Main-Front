import { Link } from 'react-router-dom'
import ConfirmPasswordField from './ConfirmPasswordField'
import NewPasswordField from './NewPasswordField'
import PasswordResetIntro from './PasswordResetIntro'
import PasswordResetStatusMessage from './PasswordResetStatusMessage'
import PasswordResetSubmitButton from './PasswordResetSubmitButton'

import { type ReactNode } from 'react'

type Props = {
  confirmPassword: string
  isCompleted: boolean
  isSubmitting: boolean
  newPassword: string
  onConfirmPasswordChange: (value: string) => void
  onNewPasswordChange: (value: string) => void
  onSubmit: () => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
  children?: ReactNode
}

function ConfirmPasswordResetForm({
  confirmPassword,
  isCompleted,
  isSubmitting,
  newPassword,
  onConfirmPasswordChange,
  onNewPasswordChange,
  onSubmit,
  statusMessage,
  statusType,
  children,
}: Props) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void onSubmit()
      }}
    >
      <PasswordResetIntro
        title={isCompleted ? 'Password updated' : 'Choose a new password'}
        description={
          isCompleted
            ? 'Your password was updated successfully. You can now sign in with the new one.'
            : 'Enter a strong password for your account. The reset link must still be valid.'
        }
      />
      {isCompleted ? null : (
        <>
          <NewPasswordField
            value={newPassword}
            onChange={onNewPasswordChange}
            disabled={isSubmitting}
          />
          <ConfirmPasswordField
            value={confirmPassword}
            onChange={onConfirmPasswordChange}
            disabled={isSubmitting}
          />
        </>
      )}
      {children}
      <PasswordResetStatusMessage message={statusMessage} type={statusType} />
      {isCompleted ? null : (
        <PasswordResetSubmitButton
          disabled={isSubmitting}
          idleLabel="Update password"
          isLoading={isSubmitting}
          loadingLabel="Updating..."
        />
      )}
      <p className="form-message">
        {isCompleted ? (
          <>
            Return to <Link to="/login">login</Link>
          </>
        ) : (
          <>
            Need a fresh link? <Link to="/reset-password">Request a new one</Link>
          </>
        )}
      </p>
    </form>
  )
}

export default ConfirmPasswordResetForm
