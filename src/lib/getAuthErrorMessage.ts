const humanizeAuthValue = (value: string) => {
    const normalized = value
        .trim()
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ')

    if (!normalized) {
        return ''
    }

    return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

const normalizeDescription = (value: string) => value.trim().replace(/\s+/g, ' ')

export const getAuthErrorMessage = (value: URLSearchParams | string | null) => {
    if (!value) {
        return ''
    }

    if (value instanceof URLSearchParams) {
        const provider = humanizeAuthValue(value.get('provider') || '')
        const errorCode = value.get('error') || ''
        const description =
            value.get('error_description') || value.get('details') || value.get('message') || ''

        if (description) {
            const normalizedDescription = normalizeDescription(description)

            if (provider && errorCode) {
                return `${provider}: ${normalizedDescription} [${errorCode}]`
            }

            if (provider) {
                return `${provider}: ${normalizedDescription}`
            }

            if (errorCode) {
                return `${normalizedDescription} [${errorCode}]`
            }

            return normalizedDescription
        }

        return humanizeAuthValue(errorCode)
    }

    return humanizeAuthValue(value)
}
