type BaseOAuthButtonProps = {
    badge: string
    className: string
    description: string
    disabled?: boolean
    label: string
    onClick: () => void
}

function BaseOAuthButton({
    badge,
    className,
    description,
    disabled = false,
    label,
    onClick,
}: BaseOAuthButtonProps) {
    return (
        <button
            className={`oauth-button ${className}`}
            type="button"
            disabled={disabled}
            onClick={onClick}
        >
            <span aria-hidden="true" className="oauth-button-badge">
                {badge}
            </span>
            <span className="oauth-button-copy">
                <span className="oauth-button-label">{label}</span>
                <span className="oauth-button-description">{description}</span>
            </span>
            <span aria-hidden="true" className="oauth-button-arrow">
                Open
            </span>
        </button>
    )
}

export default BaseOAuthButton
