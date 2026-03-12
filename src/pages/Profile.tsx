import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import {
  beginDashboardEntryLoader,
  completeDashboardEntryLoader,
  DASHBOARD_ENTRY_LOADER_MS,
  getDashboardEntryLoaderState,
} from '../lib/dashboardEntryLoader'
import { useAuth } from '../lib/useAuth'
import Footer from '../components/Footer'
import { useProfileData } from '../lib/useProfileData'
import ProfileAvatarCard from '../components/profile/ProfileAvatarCard'
import ProfileLeftStats from '../components/profile/ProfileLeftStats'
import ProfileInfoTable from '../components/profile/ProfileInfoTable'
import ProfileDangerZone from '../components/profile/ProfileDangerZone'
import ProfileTopCoderBanner from '../components/profile/ProfileTopCoderBanner'

function Profile() {
  const { isAuthenticated } = useAuth()
  const {
    apiToken,
    avatarUrl,
    deleteStatus,
    error,
    formatDate,
    formatTime,
    generateToken,
    isDeletingAccount,
    isGeneratingToken,
    isLoading,
    isUploadingAvatar,
    lastLogin,
    startDeleteAccount,
    stats,
    stopDeleteAccount,
    uploadAvatar,
    userInitials,
    userLabel,
    topCoderData,
  } = useProfileData()

  const [showEntryLoader, setShowEntryLoader] = useState(
    () => getDashboardEntryLoaderState(DASHBOARD_ENTRY_LOADER_MS).shouldShow,
  )

  useEffect(() => {
    if (!isAuthenticated || !showEntryLoader) return
    const remainingMs = beginDashboardEntryLoader(DASHBOARD_ENTRY_LOADER_MS)
    if (remainingMs <= 0) {
      completeDashboardEntryLoader()
      setShowEntryLoader(false)
      return
    }
    const timerId = window.setTimeout(() => {
      completeDashboardEntryLoader()
      setShowEntryLoader(false)
    }, remainingMs)
    return () => {
      window.clearTimeout(timerId)
    }
  }, [isAuthenticated, showEntryLoader])

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (showEntryLoader) return <ScreenLoader />
  if (isLoading) return <ScreenLoader />

  return (
    <main className="layout">
      <Menu />
      <section className="page profile-page">
        <div className="profile-container">
          <div className="profile-grid">
            <div className="profile-left">
              <ProfileAvatarCard
                avatarUrl={avatarUrl}
                initials={userInitials}
                isUploading={isUploadingAvatar}
                onUpload={uploadAvatar}
              />
              <ProfileLeftStats
                activeDays={stats?.activeDays ?? 0}
                apiToken={apiToken}
                generatingToken={isGeneratingToken}
                onGenerateToken={generateToken}
                todayWorkedText={formatTime(stats?.todayTime ?? 0)}
              />
            </div>

            <div className="profile-right">
              <ProfileInfoTable
                email={userLabel.email}
                lastLogin={lastLogin}
                linesOfCode={stats?.totalLines ?? stats?.linesOfCode ?? 0}
                name={userLabel.name}
                registrationDate={formatDate(userLabel.createdAt)}
                totalTimeText={formatTime(stats?.totalTime ?? 0)}
              />

              <ProfileTopCoderBanner data={topCoderData} />

              <ProfileDangerZone
                deleteStatus={deleteStatus}
                isSubmitting={isDeletingAccount}
                onStartDelete={startDeleteAccount}
                onStopDelete={stopDeleteAccount}
              />

              {error ? <p className="form-message form-message-error">{error}</p> : null}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Profile
