import { Link } from 'react-router-dom'

type Props = {
  backHref?: string
  backLabel?: string
  title: string
}

function SettingsPageHeader({
  backHref,
  backLabel = 'Back',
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
    </div>
  )
}

export default SettingsPageHeader
