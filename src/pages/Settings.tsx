import Menu from "../components/Menu"
import Footer from "../components/Footer"
import AvatarSettingsCard from "../components/settings/AvatarSettingsCard"
import ProfileCard from "../components/settings/ProfileCard"
import ApiTokenCard from "../components/settings/ApiTokenCard"
import ExportCard from "../components/settings/ExportCard"
import SettingsDangerZoneCard from "../components/settings/SettingsDangerZoneCard"
import SettingsPageHeader from "../components/settings/SettingsPageHeader"

function Settings() {
  return (
    <div className="layout">
      <Menu />
      <main className="settings-page">
        <div className="settings-container">
          <SettingsPageHeader
            title="Settings"
            subtitle="Manage your personal data, developer access and exports"
          />
          <div className="settings-grid">
            <AvatarSettingsCard />
            <ProfileCard />
            <ApiTokenCard />
            <ExportCard />
            <SettingsDangerZoneCard />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Settings
