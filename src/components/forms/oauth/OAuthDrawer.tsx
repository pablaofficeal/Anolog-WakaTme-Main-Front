import { useEffect, useState } from 'react'
import { type OAuthProvider } from '../../../lib/useAuth'
import OAuthButtons from './OAuthButtons'

type OAuthDrawerProps = {
    description?: string
    disabled?: boolean
    onSelect: (provider: OAuthProvider) => void | Promise<void>
    title?: string
    triggerHint?: string
    triggerLabel?: string
}

function OAuthDrawer({
    disabled = false,
    onSelect,
}: OAuthDrawerProps) {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if (!isOpen) {
            return
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false)
            }
        }

        const { overflow } = document.body.style

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = overflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    const handleSelect = async (provider: OAuthProvider) => {
        setIsOpen(false)
        await onSelect(provider)
    }

    return (
        <>
            <OAuthButtons disabled={disabled} onSelect={handleSelect} />
        </>
    )
}

export default OAuthDrawer