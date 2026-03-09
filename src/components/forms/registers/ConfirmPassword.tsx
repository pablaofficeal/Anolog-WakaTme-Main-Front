type ConfirmPasswordProps = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function ConfirmPassword({ disabled = false, onChange, value }: ConfirmPasswordProps) {
  return (
    <div className="form-item-confirm-password">
      <label htmlFor="confirm-password">Confirm Password</label>
      <input
        id="confirm-password"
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
export default ConfirmPassword
