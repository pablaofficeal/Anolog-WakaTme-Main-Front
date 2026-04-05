import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import ProfileActivityHeatmap from '../components/profile/ProfileActivityHeatmap'
import ProfileBioPanel from '../components/profile/ProfileBioPanel'
import ProfileDangerZone from '../components/profile/ProfileDangerZone'
import ProfileIdentitySection from '../components/profile/ProfileIdentitySection'
import ProfileStatsPanel from '../components/profile/ProfileStatsPanel'
import ProfileToolsPanel from '../components/profile/ProfileToolsPanel'
import ProfileTopCoderBanner from '../components/profile/ProfileTopCoderBanner'
import {
  beginDashboardEntryLoader,
  completeDashboardEntryLoader,
  DASHBOARD_ENTRY_LOADER_MS,
  getDashboardEntryLoaderState,
} from '../lib/dashboardEntryLoader'
import { useActivityData } from '../lib/useActivityData'
import { useAuth } from '../lib/useAuth'
import { useProfileData } from '../lib/useProfileData'

const getProfileHandle = (name: string, email: string) => {
  const source = email.trim().split('@')[0] || name.trim()
  const slug = source.toLowerCase().replace(/[^a-z0-9]+/g, '')
  return slug ? `@${slug}` : '@developer'
}

const getProfileLocation = (
  location: string,
  city: string,
  cityShortTitle: string,
  state: string,
  country: string,
  countryCode: string,
) => {
  if (location.trim()) {
    return location.trim()
  }

  return [
    cityShortTitle.trim() || city.trim(),
    state.trim(),
    countryCode.trim() || country.trim(),
  ]
    .filter(Boolean)
    .join(', ')
}

const toJoinedDateLabel = (value: string, formatDate: (dateStr: string) => string) => {
  if (!value) return ''
  return formatDate(value).split(',')[0] || formatDate(value)
}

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
    publicProfile,
    startDeleteAccount,
    stats,
    stopDeleteAccount,
    topCoderData,
    uploadAvatar,
    userInitials,
    userLabel,
  } = useProfileData()
  const {
    changePeriod: changeActivityPeriod,
    data: activityData,
    error: activityError,
    isLoading: isActivityLoading,
    selectedPeriod: activityPeriod,
  } = useActivityData(isAuthenticated, 'year')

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

  const profileHandle = useMemo(
    () => getProfileHandle(userLabel.name, userLabel.email),
    [userLabel.email, userLabel.name],
  )

  const profileLocation = useMemo(
    () =>
      getProfileLocation(
        publicProfile.location,
        publicProfile.city,
        publicProfile.cityShortTitle,
        publicProfile.state,
        publicProfile.country,
        publicProfile.countryCode,
      ),
    [
      publicProfile.city,
      publicProfile.cityShortTitle,
      publicProfile.country,
      publicProfile.countryCode,
      publicProfile.location,
      publicProfile.state,
    ],
  )

  const joinedDateLabel = useMemo(
    () => toJoinedDateLabel(userLabel.createdAt, formatDate),
    [formatDate, userLabel.createdAt],
  )

  const profileStats = useMemo(
    () => [
      { label: 'Active days', value: stats?.activeDays ?? 0 },
      { label: 'Today worked', value: formatTime(stats?.todayTime ?? 0) },
      { label: 'Lines of code', value: stats?.totalLines ?? stats?.linesOfCode ?? 0 },
      { label: 'Time in editor', value: formatTime(stats?.totalTime ?? 0) },
    ],
    [formatTime, stats],
  )

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (showEntryLoader) return <ScreenLoader />
  if (isLoading) return <ScreenLoader />

  return (
    <main className="layout">
      <Menu />
      <section className="page profile-page">
        <div className="profile-container">
          <div className="profile-shell">
            <aside className="profile-sidebar">
              <ProfileIdentitySection
                avatarUrl={avatarUrl}
                handle={profileHandle}
                initials={userInitials}
                isHireable={publicProfile.isHireable}
                isUploadingAvatar={isUploadingAvatar}
                joinedDate={joinedDateLabel}
                location={profileLocation}
                name={userLabel.name}
                onUploadAvatar={uploadAvatar}
                totalTrackedText={formatTime(stats?.totalTime ?? 0)}
              />

              <ProfileStatsPanel items={profileStats} />

              <ProfileToolsPanel
                apiToken={apiToken}
                isGeneratingToken={isGeneratingToken}
                onGenerateToken={generateToken}
              />

              <ProfileBioPanel bio={publicProfile.bio} />
            </aside>

            <div className="profile-content">
              <ProfileActivityHeatmap
                data={activityData}
                error={activityError}
                isLoading={isActivityLoading}
                onChangePeriod={changeActivityPeriod}
                selectedPeriod={activityPeriod}
              />

              <ProfileTopCoderBanner data={topCoderData} />

              <ProfileDangerZone
                deleteStatus={deleteStatus}
                isSubmitting={isDeletingAccount}
                onStartDelete={startDeleteAccount}
                onStopDelete={stopDeleteAccount}
              />

              {error ? <p className="form-message form-message-error profile-page-error">{error}</p> : null}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Profile
