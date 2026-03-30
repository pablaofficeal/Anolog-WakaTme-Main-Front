import Menu from "../components/Menu"
import Footer from "../components/Footer"
import ProfileCard from "../components/settings/ProfileCard"
import ExportCard from "../components/settings/ExportCard"
import SettingsPageHeader from "../components/settings/SettingsPageHeader"

function Settings() {
  return (
    <div className="layout">
      <Menu />
      <main className="settings-page">
        <div className="settings-container">
          <SettingsPageHeader
            title="Settings"
            subtitle="Manage your personal data, account details and exports"
          />
          <div className="settings-grid">
            <ProfileCard />
            <ExportCard />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Settings
