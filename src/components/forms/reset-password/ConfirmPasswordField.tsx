type Props = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function ConfirmPasswordField({ disabled = false, onChange, value }: Props) {
  return (
    <div className="form-item-confirm-password">
      <label htmlFor="reset-confirm-password">Confirm new password</label>
      <input
        id="reset-confirm-password"
        type="password"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="new-password"
        placeholder="••••••••"
        disabled={disabled}
        required
      />
    </div>
  )
}

export default ConfirmPasswordField
