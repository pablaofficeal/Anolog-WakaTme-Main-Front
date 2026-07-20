type Props = {
  disabled?: boolean
  idleLabel: string
  isLoading?: boolean
  loadingLabel: string
}

function PasswordResetSubmitButton({
  disabled = false,
  idleLabel,
  isLoading = false,
  loadingLabel,
}: Props) {
  return (
    <div className="buttons-registers">
      <button type="submit" disabled={disabled} className='reset-password-button'>
        {isLoading ? loadingLabel : idleLabel}
      </button>
    </div>
  )
}

export default PasswordResetSubmitButton
