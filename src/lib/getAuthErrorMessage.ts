export const getAuthErrorMessage = (value: string | null) => {
    if (!value) {
        return ''
    }

    if (value === 'missing_data') {
        return 'Telegram authorization data is incomplete'
    }

    if (value === 'no_code') {
        return 'Authorization code not received'
    }

    return value
}
