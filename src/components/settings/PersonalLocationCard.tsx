import SettingsSectionCard from './SettingsSectionCard'
import SettingsStatusMessage from './SettingsStatusMessage'
import SettingsTextField from './SettingsTextField'

type Props = {
  city: string
  cityShortTitle: string
  cityTimezone: string
  country: string
  countryCode: string
  isSaving: boolean
  onCityChange: (value: string) => void
  onCityShortTitleChange: (value: string) => void
  onCityTimezoneChange: (value: string) => void
  onCountryChange: (value: string) => void
  onCountryCodeChange: (value: string) => void
  onSave: () => void
  onStateChange: (value: string) => void
  state: string
  statusMessage: string
  statusType: '' | 'error' | 'success'
}

function PersonalLocationCard({
  city,
  cityShortTitle,
  cityTimezone,
  country,
  countryCode,
  isSaving,
  onCityChange,
  onCityShortTitleChange,
  onCityTimezoneChange,
  onCountryChange,
  onCountryCodeChange,
  onSave,
  onStateChange,
  state,
  statusMessage,
  statusType,
}: Props) {
  return (
    <SettingsSectionCard
      title="Location details"
      description="Store the structured location data that can power profile rendering and future integrations."
      footer={(
        <button
          className="settings-primary-btn"
          type="button"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save location'}
        </button>
      )}
    >
      <div className="settings-form-grid">
        <SettingsTextField
          label="City"
          hint="Your main city."
          placeholder="Stockholm"
          value={city}
          onChange={onCityChange}
        />
        <SettingsTextField
          label="State / Region"
          hint="Optional state, region or district."
          placeholder="Stockholm County"
          value={state}
          onChange={onStateChange}
        />
        <SettingsTextField
          label="Country"
          hint="Your country name."
          placeholder="Sweden"
          value={country}
          onChange={onCountryChange}
        />
        <SettingsTextField
          label="Country code"
          hint="Two-letter country code when available."
          placeholder="SE"
          value={countryCode}
          onChange={onCountryCodeChange}
        />
        <SettingsTextField
          label="Timezone"
          hint="IANA timezone, for example Europe/Stockholm."
          placeholder="Europe/Stockholm"
          value={cityTimezone}
          onChange={onCityTimezoneChange}
        />
        <SettingsTextField
          label="Short city title"
          hint="Compact city label for cards or badges."
          placeholder="STO"
          value={cityShortTitle}
          onChange={onCityShortTitleChange}
        />
      </div>
      <SettingsStatusMessage message={statusMessage} type={statusType} />
    </SettingsSectionCard>
  )
}

export default PersonalLocationCard
