type Props = {
  message: string
  type: '' | 'error' | 'success'
}

function SettingsStatusMessage({ message, type }: Props) {
  if (!message) {
    return null
  }

  return (
    <p className={`settings-status settings-status-${type}`}>
      {message}
    </p>
  )
}

export default SettingsStatusMessage
