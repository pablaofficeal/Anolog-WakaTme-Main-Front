type PasswordProps = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function Password({ disabled = false, onChange, value }: PasswordProps) {
  return (
    <div className="form-item-password">
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="current-password"
        placeholder="••••••••"
        disabled={disabled}
        required
      />
    </div>
  )
}
export default Password
