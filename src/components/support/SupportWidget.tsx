import { useEffect, useEffectEvent, useState } from 'react'
import useSupportChat from '../../lib/useSupportChat'
import { type AuthUser, useAuth } from '../../lib/useAuth'
import SupportLauncherButton from './SupportLauncherButton'
import SupportPanel from './SupportPanel'

const getUserName = (user: AuthUser | null) => {
  const rawName = typeof user?.name === 'string' ? user.name.trim() : ''

  return rawName || 'Guest'
}

const getUserEmail = (user: AuthUser | null) => {
  return typeof user?.email === 'string' ? user.email.trim() : ''
}

function SupportWidget() {
  const { isAuthenticated, user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const { clearError, error, isLoadingHistory, isSending, messages, sendMessage } =
    useSupportChat({
      isOpen,
      user,
    })

  const closeWidget = useEffectEvent(() => {
    clearError()
    setIsOpen(false)
  })

  const handleClose = () => {
    closeWidget()
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeWidget()
      }
    }

    const previousOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleSubmit = async () => {
    const didSend = await sendMessage(draft)

    if (didSend) {
      setDraft('')
    }
  }

  return (
    <>
      <SupportLauncherButton
        isOpen={isOpen}
        onClick={() => {
          setIsOpen(true)
        }}
      />
      {isOpen ? (
        <SupportPanel
          draft={draft}
          error={error}
          isAuthenticated={isAuthenticated}
          isLoadingHistory={isLoadingHistory}
          isSending={isSending}
          messages={messages}
          onClose={handleClose}
          onDraftChange={setDraft}
          onSubmit={handleSubmit}
          userEmail={getUserEmail(user)}
          userName={getUserName(user)}
        />
      ) : null}
    </>
  )
}

export default SupportWidget
