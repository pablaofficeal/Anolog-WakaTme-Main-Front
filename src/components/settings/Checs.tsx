type CheckboxProps = {
  checked: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}

const Checkbox = ({ checked, disabled = false, onChange }: CheckboxProps) => {
  return (
     <label className="checkbox-btn">
        <label htmlFor="checkbox" />
        <input
          id="checkbox"
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="checkmark" />
        <span className="label-span-checkbox">
          I agree to the
          <a className="login-policy-color" href="/privacy-policy">Privacy Policy</a> or
          <a className="login-policy-color" href="/terms-of-service">Terms of Service</a> or
          <a className="login-policy-color" href="/export-data-policy">Data Export Policy</a>
        </span>
      </label>
  )
}

export default Checkbox