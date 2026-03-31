import { Link } from 'react-router-dom'
import SettingsSectionCard from './SettingsSectionCard'
import SettingsStatusMessage from './SettingsStatusMessage'
import SettingsTextField from './SettingsTextField'

type Props = {
  isSaving: boolean
  newPassword: string
  oldPassword: string
  onNewPasswordChange: (value: string) => void
  onOldPasswordChange: (value: string) => void
  onSave: () => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
  username: string
}

function PersonalSecurityCard({
  isSaving,
  newPassword,
  oldPassword,
  onNewPasswordChange,
  onOldPasswordChange,
  onSave,
  statusMessage,
  statusType,
  username,
}: Props) {
  return (
    <SettingsSectionCard
      title="Security"
      description="Change your password using your current credentials."
    >
      <form
        className="settings-section-form"
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <input
          className="settings-visually-hidden-input"
          type="email"
          name="username"
          autoComplete="username"
          value={username}
          readOnly
          tabIndex={-1}
          aria-hidden="true"
        />
        <div className="settings-form-grid">
          <SettingsTextField
            label="Current password"
            hint="Needed to confirm the change."
            placeholder="Current password"
            type="password"
            value={oldPassword}
            onChange={onOldPasswordChange}
            autoComplete="current-password"
          />
          <SettingsTextField
            label="New password"
            hint="Choose a strong new password for your account."
            placeholder="New password"
            type="password"
            value={newPassword}
            onChange={onNewPasswordChange}
            autoComplete="new-password"
          />
        </div>
        <div className="settings-card-actions">
          <button
            className="settings-primary-btn"
            type="submit"
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Update password'}
          </button>
        </div>
        <SettingsStatusMessage message={statusMessage} type={statusType} />
        <p className="settings-card-note">
          Forgot your current password?{' '}
          <Link className="settings-inline-link" to="/reset-password">
            Request a reset link
          </Link>
          .
        </p>
      </form>
    </SettingsSectionCard>
  )
}

export default PersonalSecurityCard
