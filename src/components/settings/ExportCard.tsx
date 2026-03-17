import ButtonExportsProfile from './ButtonExportsProfile'
import ButtonExportsActivity from './ButtonExportsActivity'

function ExportCard() {
  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">Export Data</h2>
        <p className="settings-card-desc">Download a copy of your data in JSON format</p>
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
  )
}

export default ExportCard