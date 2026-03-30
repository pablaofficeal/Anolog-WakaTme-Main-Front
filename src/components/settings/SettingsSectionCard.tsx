import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  description: string
  footer?: ReactNode
  title: string
}

function SettingsSectionCard({
  children,
  description,
  footer,
  title,
}: Props) {
  return (
    <section className="dashboard-card settings-card">
      <div className="settings-card-header">
        <h2 className="settings-card-title">{title}</h2>
        <p className="settings-card-desc">{description}</p>
      </div>
      <div className="settings-section-body">
        {children}
      </div>
      {footer ? <div className="settings-card-actions">{footer}</div> : null}
    </section>
  )
}

export default SettingsSectionCard
