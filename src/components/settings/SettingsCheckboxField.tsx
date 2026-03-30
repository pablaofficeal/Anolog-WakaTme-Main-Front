type Props = {
  checked: boolean
  checkedLabel: string
  fullWidth?: boolean
  hint: string
  label: string
  onChange: (value: boolean) => void
  uncheckedLabel: string
}

function SettingsCheckboxField({
  checked,
  checkedLabel,
  fullWidth = false,
  hint,
  label,
  onChange,
  uncheckedLabel,
}: Props) {
  return (
    <label className={`settings-form-field ${fullWidth ? 'settings-form-field-full' : ''}`}>
      <span className="settings-field-label">{label}</span>
      <span className="settings-field-hint">{hint}</span>
      <span className="settings-checkbox-row">
        <input
          className="settings-checkbox-input"
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="settings-checkbox-text">
          {checked ? checkedLabel : uncheckedLabel}
        </span>
      </span>
    </label>
  )
}

export default SettingsCheckboxField
