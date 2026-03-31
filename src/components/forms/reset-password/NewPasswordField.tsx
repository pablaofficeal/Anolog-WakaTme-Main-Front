type Props = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function NewPasswordField({ disabled = false, onChange, value }: Props) {
  return (
    <div className="form-item-password">
      <label htmlFor="reset-new-password">New password</label>
      <input
        id="reset-new-password"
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

export default NewPasswordField
