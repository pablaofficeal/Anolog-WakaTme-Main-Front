import { Link } from 'react-router-dom'

type Props = {
  backHref?: string
  backLabel?: string
  subtitle: string
  title: string
}

function SettingsPageHeader({
  backHref,
  backLabel = 'Back',
  subtitle,
  title,
}: Props) {
  return (
    <div className="settings-header">
      {backHref ? (
        <Link className="settings-back-link" to={backHref}>
          {backLabel}
        </Link>
      ) : null}
      <h1 className="settings-title">{title}</h1>
      <p className="settings-subtitle">{subtitle}</p>
    </div>
  )
}

export default SettingsPageHeader
