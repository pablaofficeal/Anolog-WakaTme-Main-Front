import SettingsCheckboxField from './SettingsCheckboxField'
import SettingsSectionCard from './SettingsSectionCard'
import SettingsStatusMessage from './SettingsStatusMessage'
import SettingsTextField from './SettingsTextField'
import SettingsTextareaField from './SettingsTextareaField'

type Props = {
  bio: string
  isHireable: boolean
  isSaving: boolean
  location: string
  onBioChange: (value: string) => void
  onHireableChange: (value: boolean) => void
  onLocationChange: (value: string) => void
  onSave: () => void
  onWebsiteChange: (value: string) => void
  statusMessage: string
  statusType: '' | 'error' | 'success'
  website: string
}

function CreateBio({
  bio,
  isHireable,
  isSaving,
  location,
  onBioChange,
  onHireableChange,
  onLocationChange,
  onSave,
  onWebsiteChange,
  statusMessage,
  statusType,
  website,
}: Props) {
  return (
    <SettingsSectionCard
      title="Personal details"
      description="Manage the information that describes you across your public profile."
      footer={(
        <button
          className="settings-primary-btn"
          type="button"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save personal details'}
        </button>
      )}
    >
      <div className="settings-form-grid">
        <SettingsTextareaField
          label="Bio"
          hint="A short intro about you, what you build or what you are focused on."
          placeholder="Tell people a little bit about yourself"
          value={bio}
          onChange={onBioChange}
          fullWidth
          rows={5}
        />
        <SettingsTextField
          label="Website"
          hint="Portfolio, personal website or any public link you want to show."
          placeholder="https://your-site.com"
          type="url"
          value={website}
          onChange={onWebsiteChange}
        />
        <SettingsTextField
          label="Location"
          hint="A readable location line that can be shown in your profile."
          placeholder="Remote / Stockholm / Europe"
          value={location}
          onChange={onLocationChange}
        />
        <SettingsCheckboxField
          label="Hireable"
          hint="Let people know if you are open to freelance, contract or full-time work."
          checked={isHireable}
          checkedLabel="Open to opportunities"
          uncheckedLabel="Not looking right now"
          onChange={onHireableChange}
          fullWidth
        />
      </div>
      <SettingsStatusMessage message={statusMessage} type={statusType} />
    </SettingsSectionCard>
  )
}

export default CreateBio
