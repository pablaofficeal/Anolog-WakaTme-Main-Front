import { Navigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import CreateBio from '../components/settings/CreateBio'
import PersonalIdentityCard from '../components/settings/PersonalIdentityCard'
import PersonalLocationCard from '../components/settings/PersonalLocationCard'
import PersonalSecurityCard from '../components/settings/PersonalSecurityCard'
import SettingsPageHeader from '../components/settings/SettingsPageHeader'
import { useAuth } from '../lib/useAuth'
import { usePersonalSettings } from '../lib/usePersonalSettings'

function PersonalsSettings() {
  const { isAuthenticated } = useAuth()
  const {
    account,
    deleteProfileBio,
    error,
    hasProfileRecord,
    isDeletingProfile,
    isLoading,
    profile,
    saveIdentity,
    saveLocation,
    savePassword,
    saveProfile,
    saving,
    setAccountField,
    setProfileField,
    statuses,
  } = usePersonalSettings(isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (isLoading) {
    return <ScreenLoader />
  }

  return (
    <div className="layout">
      <Menu />
      <main className="settings-page">
        <div className="settings-container">
          <SettingsPageHeader
            backHref="/settings"
            backLabel="Back to settings"
            title="Personal Data"
            subtitle="Update the profile details, contact info and security settings connected to your account."
          />

          {error ? <p className="form-message form-message-error settings-page-error">{error}</p> : null}

          <div className="settings-grid">
            <PersonalIdentityCard
              email={account.email}
              name={account.name}
              isSaving={saving.identity}
              onEmailChange={(value) => setAccountField('email', value)}
              onNameChange={(value) => setAccountField('name', value)}
              onSave={saveIdentity}
              statusMessage={statuses.identity.message}
              statusType={statuses.identity.type}
            />

            <CreateBio
              bio={profile.bio}
              canDelete={hasProfileRecord}
              isDeleting={isDeletingProfile}
              isHireable={profile.isHireable}
              isSaving={saving.profile}
              location={profile.location}
              onBioChange={(value) => setProfileField('bio', value)}
              onDelete={deleteProfileBio}
              onHireableChange={(value) => setProfileField('isHireable', value)}
              onLocationChange={(value) => setProfileField('location', value)}
              onSave={saveProfile}
              onWebsiteChange={(value) => setProfileField('website', value)}
              statusMessage={statuses.profile.message}
              statusType={statuses.profile.type}
              website={profile.website}
            />

            <PersonalLocationCard
              city={profile.city}
              cityShortTitle={profile.cityShortTitle}
              cityTimezone={profile.cityTimezone}
              country={profile.country}
              countryCode={profile.countryCode}
              isSaving={saving.location}
              onCityChange={(value) => setProfileField('city', value)}
              onCityShortTitleChange={(value) => setProfileField('cityShortTitle', value)}
              onCityTimezoneChange={(value) => setProfileField('cityTimezone', value)}
              onCountryChange={(value) => setProfileField('country', value)}
              onCountryCodeChange={(value) => setProfileField('countryCode', value)}
              onSave={saveLocation}
              onStateChange={(value) => setProfileField('state', value)}
              state={profile.state}
              statusMessage={statuses.location.message}
              statusType={statuses.location.type}
            />

            <PersonalSecurityCard
              isSaving={saving.password}
              newPassword={account.newPassword}
              oldPassword={account.oldPassword}
              onNewPasswordChange={(value) => setAccountField('newPassword', value)}
              onOldPasswordChange={(value) => setAccountField('oldPassword', value)}
              onSave={savePassword}
              statusMessage={statuses.password.message}
              statusType={statuses.password.type}
              username={account.email}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default PersonalsSettings
