type NameProps = {
  disabled?: boolean
  onChange: (value: string) => void
  value: string
}

function Name({ disabled = false, onChange, value }: NameProps) {
  return (
    <div className="form-item-name">
      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="name"
        placeholder="Your name"
        disabled={disabled}
        required
      />
    </div>
  )
}
export default Name
