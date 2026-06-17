import { useMemo, useState } from 'react'

type DeleteStatus =
  | 'none'
  | 'requested'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'cancelled'
  | 'deleted'

type Props = {
  deleteStatus: DeleteStatus
  isSubmitting: boolean
  onStartDelete: () => void
  onStopDelete: () => void
}

const canStartDelete = (status: DeleteStatus) =>
  status === 'none' || status === 'cancelled' || status === 'rejected' || status === 'deleted'

const canStopDelete = (status: DeleteStatus) =>
  status === 'requested' || status === 'in_review' || status === 'approved'

function ProfileDangerZone({ deleteStatus, isSubmitting, onStartDelete, onStopDelete }: Props) {
  const [showConfirm, setShowConfirm] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  const showDecision = useMemo(() => deleteStatus && deleteStatus !== 'none', [deleteStatus])

  const confirmDelete = async () => {
    if (!agreeToTerms) return
    await onStartDelete()
    setShowConfirm(false)
    setAgreeToTerms(false)
  }

  return (
    <div className="profile-danger-zone">
      <h4 className="profile-danger-title">Danger zone</h4>

      {showDecision ? (
        <div className="profile-delete-status">
          <span className="profile-delete-status-label">Decision:</span>
          <span className={`profile-delete-status-value profile-status-${deleteStatus}`}>
            {deleteStatus}
          </span>
        </div>
      ) : null}

      {canStartDelete(deleteStatus) ? (
        <button type="button" onClick={() => setShowConfirm(true)} className="btn profile-danger-button">
          Delete account
        </button>
      ) : null}

      {canStopDelete(deleteStatus) ? (
        <button type="button" onClick={onStopDelete} className="btn profile-danger-button" disabled={isSubmitting}>
          Stop delete account
        </button>
      ) : null}

      {showConfirm ? (
        <div className="profile-modal-overlay" onClick={() => setShowConfirm(false)}>
          <div className="profile-modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="profile-modal-title">Delete Account Request</h3>
            <p className="profile-modal-text">
              By submitting this request, you agree to the following conditions:
            </p>
            <div className="profile-checkbox-group">
              <input
                type="checkbox"
                id="profile-delete-agree"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="profile-form-checkbox"
              />
              <label htmlFor="profile-delete-agree" className="profile-checkbox-label">
                According to the <a href="/privacy-policy" className="profile-privacy-policy-link">privacy policy</a>, I confirm that my account deletion request is being processed and the account will be removed within 30 days.
              </label>
            </div>
            <div className="profile-modal-actions">
              <button
                type="button"
                onClick={confirmDelete}
                className="btn profile-danger-button"
                disabled={!agreeToTerms || isSubmitting}
              >
                {isSubmitting ? (
                  <span className="profile-inline-loader">
                    <span className="profile-spinner" /> Sending...
                  </span>
                ) : (
                  'Send Request'
                )}
              </button>

              <button type="button" onClick={() => setShowConfirm(false)} className="btn-cancel">
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default ProfileDangerZone