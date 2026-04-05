import ProfileDangerZone from '../profile/ProfileDangerZone'
import { useDeleteAccount } from '../../lib/useDeleteAccount'

function SettingsDangerZoneCard() {
  const {
    deleteStatus,
    error,
    isLoading,
    isSubmitting,
    startDeleteAccount,
    stopDeleteAccount,
  } = useDeleteAccount()

  if (isLoading) {
    return null
  }

  return (
    <>
      <ProfileDangerZone
        deleteStatus={deleteStatus}
        isSubmitting={isSubmitting}
        onStartDelete={startDeleteAccount}
        onStopDelete={stopDeleteAccount}
      />
      {error ? <p className="settings-export-error settings-card-error">{error}</p> : null}
    </>
  )
}

export default SettingsDangerZoneCard
