type Props = {
  message: string
  type: '' | 'error' | 'success'
}

function PasswordResetStatusMessage({ message, type }: Props) {
  if (!message) {
    return null
  }

  return <p className={`form-message form-message-${type}`}>{message}</p>
}

export default PasswordResetStatusMessage
