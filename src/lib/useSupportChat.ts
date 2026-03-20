import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import { type AuthUser } from './useAuth'

const SUPPORT_HISTORY_ENDPOINT = '/v1/api/support/get/all/messager'
const SUPPORT_SEND_ENDPOINT = '/v1/api/support/api/v1/send/masseger'

type SupportApiMessage = {
  created_at?: string | null
  id?: string
  message?: string
  user_id?: number | null
}

export type SupportMessageRole = 'system' | 'user'
export type SupportMessageState = 'error' | 'sending' | 'sent'

export type SupportMessage = {
  body: string
  createdAt: string
  id: string
  role: SupportMessageRole
  state?: SupportMessageState
}

type UseSupportChatOptions = {
  isOpen: boolean
  user: AuthUser | null
}

const createMessageId = (prefix: string) => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

const getUserId = (user: AuthUser | null) => {
  const rawUserId = user?.id

  if (typeof rawUserId === 'number' && Number.isFinite(rawUserId)) {
    return rawUserId
  }

  if (typeof rawUserId === 'string' && rawUserId.trim()) {
    const parsedUserId = Number(rawUserId)

    if (Number.isFinite(parsedUserId)) {
      return parsedUserId
    }
  }

  return null
}

const sortMessages = (messages: SupportMessage[]) =>
  [...messages].sort((left, right) => {
    const leftTime = new Date(left.createdAt).getTime()
    const rightTime = new Date(right.createdAt).getTime()

    return leftTime - rightTime
  })

const normalizeMessageDate = (value: string | null | undefined) => {
  if (!value) {
    return new Date().toISOString()
  }

  const parsed = new Date(value)

  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString()
  }

  return parsed.toISOString()
}

const mapSupportApiMessage = (message: SupportApiMessage): SupportMessage => ({
  body: typeof message.message === 'string' ? message.message : '',
  createdAt: normalizeMessageDate(message.created_at),
  id: typeof message.id === 'string' && message.id ? message.id : createMessageId('support-history'),
  role: 'user',
})

const buildSystemMessage = (body: string): SupportMessage => ({
  body,
  createdAt: new Date().toISOString(),
  id: createMessageId('support-system'),
  role: 'system',
  state: 'sent',
})

const appendSystemMessage = (
  setLocalMessages: Dispatch<SetStateAction<SupportMessage[]>>,
  body: string,
) => {
  setLocalMessages((currentMessages) =>
    sortMessages([...currentMessages, buildSystemMessage(body)]),
  )
}

function useSupportChat({ isOpen, user }: UseSupportChatOptions) {
  const [historyMessages, setHistoryMessages] = useState<SupportMessage[]>([])
  const [localMessages, setLocalMessages] = useState<SupportMessage[]>([])
  const [isLoadingHistory, setIsLoadingHistory] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const userId = getUserId(user)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    if (userId == null) {
      setHistoryMessages([])
      return
    }

    let isCancelled = false

    const loadHistory = async () => {
      setIsLoadingHistory(true)
      setError(null)

      try {
        const response = await apiFetch<SupportApiMessage[]>(SUPPORT_HISTORY_ENDPOINT, {
          method: 'GET',
        })

        if (isCancelled) {
          return
        }

        const nextHistory = Array.isArray(response)
          ? response
              .filter((message) => Number(message.user_id) === Number(userId))
              .map(mapSupportApiMessage)
          : []

        setHistoryMessages(sortMessages(nextHistory))
      } catch (requestError) {
        if (!isCancelled) {
          setError(getErrorMessage(requestError, 'Failed to load support history'))
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingHistory(false)
        }
      }
    }

    void loadHistory()

    return () => {
      isCancelled = true
    }
  }, [isOpen, userId])

  const syncHistoryAfterSend = async () => {
    if (userId == null) {
      return false
    }

    try {
      const response = await apiFetch<SupportApiMessage[]>(SUPPORT_HISTORY_ENDPOINT, {
        method: 'GET',
      })

      const nextHistory = Array.isArray(response)
        ? response
            .filter((message) => Number(message.user_id) === Number(userId))
            .map(mapSupportApiMessage)
        : []

      setHistoryMessages(sortMessages(nextHistory))

      return true
    } catch {
      return false
    }
  }

  const clearError = () => {
    setError(null)
  }

  const sendMessage = async (message: string) => {
    const normalizedMessage = message.trim()

    if (!normalizedMessage) {
      return false
    }

    const temporaryMessageId = createMessageId('support-pending')
    const nextPendingMessage: SupportMessage = {
      body: normalizedMessage,
      createdAt: new Date().toISOString(),
      id: temporaryMessageId,
      role: 'user',
      state: 'sending',
    }

    setError(null)
    setIsSending(true)
    setLocalMessages((currentMessages) =>
      sortMessages([...currentMessages, nextPendingMessage]),
    )

    try {
      await apiFetch<{ message?: string; status?: string }>(SUPPORT_SEND_ENDPOINT, {
        body: JSON.stringify({ message: normalizedMessage }),
        method: 'POST',
      })

      const didSyncHistory = await syncHistoryAfterSend()

      if (didSyncHistory) {
        setLocalMessages((currentMessages) =>
          currentMessages.filter((currentMessage) => currentMessage.id !== temporaryMessageId),
        )
      } else {
        setLocalMessages((currentMessages) =>
          currentMessages.map((currentMessage) =>
            currentMessage.id === temporaryMessageId
              ? { ...currentMessage, state: 'sent' }
              : currentMessage,
          ),
        )
      }

      appendSystemMessage(
        setLocalMessages,
        userId == null
          ? 'Message saved. Add your email inside the text if you want a direct reply from support.'
          : 'Message saved. Support can now see it together with your account context.',
      )

      return true
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Failed to send support message'))
      setLocalMessages((currentMessages) =>
        currentMessages.map((currentMessage) =>
          currentMessage.id === temporaryMessageId
            ? { ...currentMessage, state: 'error' }
            : currentMessage,
        ),
      )

      return false
    } finally {
      setIsSending(false)
    }
  }

  return {
    clearError,
    error,
    isLoadingHistory,
    isSending,
    messages: sortMessages([...historyMessages, ...localMessages]),
    sendMessage,
  }
}

export default useSupportChat
