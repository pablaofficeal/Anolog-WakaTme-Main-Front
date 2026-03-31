import { Link } from 'react-router-dom'
import EmailField from './EmailField'
import PasswordResetIntro from './PasswordResetIntro'
import PasswordResetStatusMessage from './PasswordResetStatusMessage'
import PasswordResetSubmitButton from './PasswordResetSubmitButton'

type Props = {
  email: string
  isSubmitting: boolean
  onEmailChange: (value: string) => void
  onSubmit: () => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
}

function RequestPasswordResetForm({
  email,
  isSubmitting,
  onEmailChange,
  onSubmit,
  statusMessage,
  statusType,
}: Props) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void onSubmit()
      }}
    >
      <PasswordResetIntro
        title="Reset your password"
        description="Enter the email linked to your account and we will send a reset link if the account exists."
      />
      <EmailField
        value={email}
        onChange={onEmailChange}
        disabled={isSubmitting}
      />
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
