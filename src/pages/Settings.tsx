import Menu from "../components/Menu"
import Footer from "../components/Footer"
import ButtonExportsProfile from "../components/settings/ButtonExportsProfile"
import ButtonExportsActivity from "../components/settings/ButtonExportsActivity"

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
            <section className="dashboard-card settings-card">
              <div className="settings-card-header">
                <h2 className="settings-card-title">Export Data</h2>
                <p className="settings-card-desc">
                  Download a copy of your data in JSON format
                </p>
              </div>
              <div className="settings-export-list">
                <div className="settings-export-row">
                  <div className="settings-export-info">
                    <span className="settings-export-name">Profile Data</span>
                    <span className="settings-export-hint">Account info, preferences</span>
                  </div>
                  <ButtonExportsProfile />
                </div>
                <div className="settings-export-row">
                  <div className="settings-export-info">
                    <span className="settings-export-name">Activity Data</span>
                    <span className="settings-export-hint">All coding activity history</span>
                  </div>
                  <ButtonExportsActivity />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Settings