import BaseOAuthButton from './BaseOAuthButton'
import githubIcon from '../../../assets/icon/oauth-login-icons/icon-github.webp'

type GithubButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function GithubButton({ disabled = false, onClick }: GithubButtonProps) {
    return (
        <>
    <BaseOAuthButton badge={<img className="oauth-button-badge-icon" src={githubIcon} alt="GitHub" />} className="oauth-button-github" disabled={disabled} label="GitHub" onClick={onClick} />
    </>
  )
}

export default GithubButton