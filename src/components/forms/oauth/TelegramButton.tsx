import BaseOAuthButton from './BaseOAuthButton'
import telegramIcon from '../../../assets/icon/oauth-login-icons/icon-telegram.webp'

type TelegramButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function TelegramButton({ disabled = false, onClick }: TelegramButtonProps) {
    return (
        <BaseOAuthButton
            badge={<img className="oauth-button-badge-icon" src={telegramIcon} alt="Telegram" />}
            className="oauth-button-telegram"
            description="Authorize through Telegram messenger"
            disabled={disabled}
            label="Telegram"
            onClick={onClick}
        />
    )
}

export default TelegramButton