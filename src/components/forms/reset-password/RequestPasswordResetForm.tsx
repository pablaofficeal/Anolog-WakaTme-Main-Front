import { Link } from 'react-router-dom'
import EmailField from './EmailField'
import PasswordResetIntro from './PasswordResetIntro'
import PasswordResetStatusMessage from './PasswordResetStatusMessage'
import PasswordResetSubmitButton from './PasswordResetSubmitButton'

import { type ReactNode } from 'react'

type Props = {
  email: string
  isSubmitting: boolean
  onEmailChange: (value: string) => void
  onSubmit: () => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
  children?: ReactNode
}

function RequestPasswordResetForm({
  email,
  isSubmitting,
  onEmailChange,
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
      <PasswordResetIntro />
      <EmailField
        value={email}
        onChange={onEmailChange}
        disabled={isSubmitting}
      />
      {children}
      <PasswordResetStatusMessage message={statusMessage} type={statusType} />
      <PasswordResetSubmitButton
        disabled={isSubmitting}
        idleLabel="Send reset link"
        isLoading={isSubmitting}
        loadingLabel="Sending..."
      />
      <p className="form-message">
        Remembered it? <Link to="/login">Back to login</Link>
      </p>
    </form>
  )
}

export default RequestPasswordResetForm
