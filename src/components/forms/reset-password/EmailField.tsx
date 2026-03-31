type Props = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function EmailField({ disabled = false, onChange, value }: Props) {
  return (
    <div className="form-item-email">
      <label htmlFor="reset-email">Email</label>
      <input
        id="reset-email"
        type="email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="email"
        placeholder="your@email.com"
        disabled={disabled}
        required
      />
    </div>
  )
}

export default EmailField
