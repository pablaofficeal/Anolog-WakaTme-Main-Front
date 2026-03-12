import React from 'react';
import BaseOAuthButton from './BaseOAuthButton'
import githubIcon from '../../../assets/icon/icon-github.png'

type GithubButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function GithubButton({ disabled = false, onClick }: GithubButtonProps) {
    return (
        <>
    <BaseOAuthButton badge={<img className="oauth-button-badge-icon" src={githubIcon} alt="GitHub" />} className="oauth-button-github" description="Continue with your developer profile" disabled={disabled} label="GitHub" onClick={onClick} />
    </>
  );
}

export default GithubButton;
