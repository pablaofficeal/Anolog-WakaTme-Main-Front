type EmailProps = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function Email({ disabled = false, onChange, value }: EmailProps) {
  return (
    <div className="form-item-email">
      <label htmlFor="email">Email</label>
      <input
        id="email"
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
export default Email
