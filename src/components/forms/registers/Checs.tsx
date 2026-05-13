type CheckboxProps = {
  checked: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}

const Checkbox = ({ checked, disabled = false, onChange }: CheckboxProps) => {
  return (
      <label className="checkbox-wrapper">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          required
        />
        <div className="checkmark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 6L9 17L4 12" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="label">I agree to the <a className="login-policy-color" href="/privacy-policy">Privacy Policy</a> or <a className="login-policy-color" href="/terms-of-service">Terms of Service</a></span>
      </label>
  );
}

export default Checkbox;