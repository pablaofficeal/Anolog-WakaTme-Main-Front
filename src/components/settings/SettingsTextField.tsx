type Props = {
  autoComplete?: string
  fullWidth?: boolean
  hint: string
  label: string
  onChange: (value: string) => void
  placeholder: string
  type?: 'email' | 'password' | 'text' | 'url'
  value: string
}

function SettingsTextField({
  autoComplete,
  fullWidth = false,
  hint,
  label,
  onChange,
  placeholder,
  type = 'text',
  value,
}: Props) {
  return (
    <label className={`settings-form-field ${fullWidth ? 'settings-form-field-full' : ''}`}>
      <span className="settings-field-label">{label}</span>
      <span className="settings-field-hint">{hint}</span>
      <input
        className="settings-input settings-input-full"
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export default SettingsTextField
