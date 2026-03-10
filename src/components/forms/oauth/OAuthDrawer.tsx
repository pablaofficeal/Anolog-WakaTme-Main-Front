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
    description = 'Pick the service you want to use for fast authorization.',
    disabled = false,
    onSelect,
    title = 'Continue with a service',
    triggerHint = 'Google, GitHub, Telegram',
    triggerLabel = 'Open quick authorization',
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
            <div className="oauth-launcher">
                <button
                    className="oauth-launcher-button"
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                        setIsOpen(true)
                    }}
                >
                    <span className="oauth-launcher-copy">
                        <span className="oauth-launcher-label">{triggerLabel}</span>
                        <span className="oauth-launcher-hint">{triggerHint}</span>
                    </span>
                    <span aria-hidden="true" className="oauth-launcher-icon">
                        +
                    </span>
                </button>
            </div>
            {isOpen ? (
                <div aria-modal="true" className="oauth-modal" role="dialog">
                    <div
                        aria-hidden="true"
                        className="oauth-modal-backdrop"
                        onClick={() => {
                            setIsOpen(false)
                        }}
                    />
                    <section className="oauth-modal-panel">
                        <div className="oauth-modal-handle" />
                        <div className="oauth-modal-header">
                            <div className="oauth-modal-copy">
                                <p className="oauth-modal-kicker">Quick access</p>
                                <h2>{title}</h2>
                                <p className="oauth-modal-description">{description}</p>
                            </div>
                            <button
                                className="oauth-modal-close"
                                type="button"
                                onClick={() => {
                                    setIsOpen(false)
                                }}
                            >
                                Close
                            </button>
                        </div>
                        <OAuthButtons disabled={disabled} onSelect={handleSelect} />
                    </section>
                </div>
            ) : null}
        </>
    )
}

export default OAuthDrawer
