type BaseOAuthButtonProps = {
    badge: React.ReactNode
    className: string
    description: string
    disabled?: boolean
    label: string
    onClick: () => void
    trackingPixelSrc?: string
}

function BaseOAuthButton({
    badge,
    className,
    description,
    disabled = false,
    label,
    onClick,
    trackingPixelSrc,
}: BaseOAuthButtonProps) {
    return (
        <button
            className={`oauth-button ${className}`}
            type="button"
            disabled={disabled}
            onClick={onClick}
        >
            {trackingPixelSrc ? (
                <img
                    src={trackingPixelSrc}
                    alt=""
                    width={1}
                    height={1}
                    loading="eager"
                    style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                />
            ) : null}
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
