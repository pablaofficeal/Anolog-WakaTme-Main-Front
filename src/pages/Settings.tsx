import Menu from "../components/Menu"
import Footer from "../components/Footer"
import ProfileCard from "../components/settings/ProfileCard"
import ExportCard from "../components/settings/ExportCard"

function Settings() {
  return (
    <div className="layout">
      <Menu />
      <main className="settings-page">
        <div className="settings-container">
          <div className="settings-header">
            <h1 className="settings-title">Settings</h1>
            <p className="settings-subtitle">Manage your account and data</p>
          </div>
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