import { type OAuthProvider } from '../../../lib/useAuth'
import GithubButton from './GithubButton'
import GoogleButton from './GoogleButton'
import TelegramButton from './TelegramButton'

type OAuthButtonsProps = {
    disabled?: boolean
    onSelect: (provider: OAuthProvider) => void | Promise<void>
}

function OAuthButtons({ disabled = false, onSelect }: OAuthButtonsProps) {
    return (
        <div className="oauth-buttons">
            <GithubButton
                disabled={disabled}
                onClick={() => {
                    void onSelect('github')
                }}
            />
            <GoogleButton
                disabled={disabled}
                onClick={() => {
                    void onSelect('google')
                }}
            />
            <TelegramButton
                disabled={disabled}
                onClick={() => {
                    void onSelect('telegram')
                }}
            />
        </div>
    )
}

export default OAuthButtons
