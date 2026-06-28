import BaseOAuthButton from './BaseOAuthButton'
import googleIcon from '../../../assets/icon/oauth-login-icons/icon-google.webp'

type GoogleButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function GoogleButton({ disabled = false, onClick }: GoogleButtonProps) {
    return (
        <BaseOAuthButton
            badge={<img className="oauth-button-badge-icon" src={googleIcon} alt="Google" />}
            className="oauth-button-google"
            description="Use your Google account in one step"
            disabled={disabled}
            label="Google"
            onClick={onClick}
        />
    )
}

export default GoogleButton