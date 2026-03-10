import BaseOAuthButton from './BaseOAuthButton'

type TelegramButtonProps = {
    disabled?: boolean
    onClick: () => void
}

function TelegramButton({ disabled = false, onClick }: TelegramButtonProps) {
    return (
        <BaseOAuthButton
            badge="TG"
            className="oauth-button-telegram"
            description="Authorize through Telegram messenger"
            disabled={disabled}
            label="Telegram"
            onClick={onClick}
        />
    )
}

export default TelegramButton
