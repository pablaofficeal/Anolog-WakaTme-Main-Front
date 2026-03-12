import BaseOAuthButton from './BaseOAuthButton'

type GithubButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function GithubButton({ disabled = false, onClick }: GithubButtonProps) {
    return (
        <>
            <img src="" alt="" />
            <BaseOAuthButton
                className="oauth-button-github"
                description="Continue with your developer profile"
                disabled={disabled}
                label="GitHub"
                onClick={onClick} badge={''} />
        </>
    )
}

export default GithubButton
