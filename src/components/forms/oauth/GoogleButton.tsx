import BaseOAuthButton from './BaseOAuthButton'

type GoogleButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function GoogleButton({ disabled = false, onClick }: GoogleButtonProps) {
    return (
        <BaseOAuthButton
            badge="G"
            className="oauth-button-google"
            description="Use your Google account in one step"
            disabled={disabled}
            label="Google"
            onClick={onClick}
        />
    )
}

export default GoogleButton
