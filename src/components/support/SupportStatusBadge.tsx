type SupportStatusBadgeProps = {
  label: string
  tone?: 'accent' | 'neutral'
}

function SupportStatusBadge({
  label,
  tone = 'neutral',
}: SupportStatusBadgeProps) {
  return (
    <span className={`support-status-badge support-status-badge--${tone}`}>
      {label}
    </span>
  )
}

export default SupportStatusBadge
