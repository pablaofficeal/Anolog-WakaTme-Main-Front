import SettingsSectionCard from './SettingsSectionCard'
import SettingsStatusMessage from './SettingsStatusMessage'
import SettingsTextField from './SettingsTextField'

type Props = {
  email: string
  isSaving: boolean
  name: string
  onEmailChange: (value: string) => void
  onNameChange: (value: string) => void
  onSave: () => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
}

function PersonalIdentityCard({
  email,
  isSaving,
  name,
  onEmailChange,
  onNameChange,
  onSave,
  statusMessage,
  statusType,
}: Props) {
  return (
    <SettingsSectionCard
      title="Account basics"
      description="Update the main account data used across your profile and authentication flow."
      footer={(
        <button
          className="settings-primary-btn"
          type="button"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save account data'}
        </button>
      )}
    >
      <div className="settings-form-grid">
        <SettingsTextField
          label="Name"
          hint="Your display name in the app."
          placeholder="Your name"
          value={name}
          onChange={onNameChange}
          autoComplete="name"
        />
        <SettingsTextField
          label="Email"
          hint="The email address attached to your account."
          placeholder="your@email.com"
          type="email"
          value={email}
          onChange={onEmailChange}
          autoComplete="email"
        />
      </div>
      <SettingsStatusMessage message={statusMessage} type={statusType} />
    </SettingsSectionCard>
  )
}

export default PersonalIdentityCard
