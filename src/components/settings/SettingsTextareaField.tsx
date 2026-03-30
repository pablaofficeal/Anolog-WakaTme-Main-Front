type Props = {
  fullWidth?: boolean
  hint: string
  label: string
  onChange: (value: string) => void
  placeholder: string
  rows?: number
  value: string
}

function SettingsTextareaField({
  fullWidth = false,
  hint,
  label,
  onChange,
  placeholder,
  rows = 4,
  value,
}: Props) {
  return (
    <label className={`settings-form-field ${fullWidth ? 'settings-form-field-full' : ''}`}>
      <span className="settings-field-label">{label}</span>
      <span className="settings-field-hint">{hint}</span>
      <textarea
        className="settings-input settings-input-full settings-textarea"
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export default SettingsTextareaField
