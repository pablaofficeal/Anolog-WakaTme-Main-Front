import { Link } from 'react-router-dom'
import editIcon from '../../assets/icon/icon-edit.png'

type Props = {
  email: string
  lastLogin: string
  linesOfCode: number
  name: string
  registrationDate: string
  totalTimeText: string
}

function ProfileInfoTable({
  email,
  lastLogin,
  linesOfCode,
  name,
  registrationDate,
  totalTimeText,
}: Props) {
  return (
    <div className="profile-info-table">
      <div className="profile-info-cell profile-label-cell">Email:</div>
      <div className="profile-info-cell profile-label-cell">Last login:</div>
      <div className="profile-info-cell profile-label-cell">Lines of code:</div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{email || '—'}</samp>
        <Link to="/settings/personal" className="profile-edit-link">
          <img src={editIcon} alt="edit" loading="lazy" className="profile-edit-icon" />
        </Link>
      </div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{lastLogin || 'Loading...'}</samp>
      </div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{linesOfCode}</samp>
      </div>

      <div className="profile-info-cell profile-label-cell">Name:</div>
      <div className="profile-info-cell profile-label-cell">Registration Date:</div>
      <div className="profile-info-cell profile-label-cell">Time in the editor:</div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{name || '—'}</samp>
        <Link to="/settings/personal" className="profile-edit-link">
          <img src={editIcon} alt="edit" loading="lazy" className="profile-edit-icon" />
        </Link>
      </div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{registrationDate || 'Loading...'}</samp>
      </div>
      <div className="profile-info-cell profile-value-cell">
        <samp>{totalTimeText}</samp>
      </div>
    </div>
  )
}

export default ProfileInfoTable
