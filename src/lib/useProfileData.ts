import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getBackendUrl, getCookie, getErrorMessage } from './useApi'
import { useAuth } from './useAuth'
import { useStats } from './useStats'

type DashboardStats = {
  activeDays?: number
  todayTime?: number
  totalLines?: number
  linesOfCode?: number
  totalTime?: number
}

type PublicProfile = {
  bio: string
  city: string
  cityShortTitle: string
  country: string
  countryCode: string
  isHireable: boolean
  location: string
  state: string
  website: string
}

type DeleteAccountStatus =
  | 'none'
  | 'requested'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'cancelled'
  | 'deleted'

const formatTime = (seconds: number) => {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  return `${hours}H ${minutes}M`
}

const pad = (value: number) => String(value).padStart(2, '0')

const formatDate = (dateStr: string) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

const getStringField = (value: unknown) => (typeof value === 'string' ? value : '')
const getNumberField = (value: unknown) => {
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

const initialPublicProfile: PublicProfile = {
  bio: '',
  city: '',
  cityShortTitle: '',
  country: '',
  countryCode: '',
  isHireable: false,
  location: '',
  state: '',
  website: '',
}

const isNotFoundError = (error: unknown) => {
  const message = getErrorMessage(error, '').toLowerCase()
  return message.includes('404') || message.includes('not found')
}

const toPublicProfile = (value: unknown): PublicProfile => {
  const record = (value ?? {}) as Record<string, unknown>

  return {
    bio: getStringField(record.bio),
    city: getStringField(record.city),
    cityShortTitle: getStringField(record.cityShortTitle ?? record.city_short_title),
    country: getStringField(record.country),
    countryCode: getStringField(record.countryCode ?? record.country_code),
    isHireable: Boolean(record.isHireable ?? record.is_hireable),
    location: getStringField(record.location),
    state: getStringField(record.state),
    website: getStringField(record.website),
  }
}

export const useProfileData = () => {
  const { apiFetch, getCurrentUser, user } = useAuth()
  const { getDashboardStats } = useStats()

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [avatarUrl, setAvatarUrl] = useState('')
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false)
  const [publicProfile, setPublicProfile] = useState<PublicProfile>(initialPublicProfile)

  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [lastLogin, setLastLogin] = useState('')

  const [apiToken, setApiToken] = useState('')
  const [isGeneratingToken, setIsGeneratingToken] = useState(false)

  const [deleteStatus, setDeleteStatus] = useState<DeleteAccountStatus>('none')
  const [isDeletingAccount, setIsDeletingAccount] = useState(false)
  const [topCoderData, setTopCoderData] = useState<{
    duration: string
    linesOfCode: number
    medalLabel: string
    medalPlace: 1 | 2 | 3
    topLanguage: string
  } | null>(null)

  const userLabel = useMemo(() => {
    const record = (user ?? {}) as Record<string, unknown>
    return {
      avatar: getStringField(record.avatar),
      createdAt: getStringField(record.createdAt || record.registrationDate),
      email: getStringField(record.email),
      id: getNumberField(record.id),
      name: getStringField(record.name),
    }
  }, [user])

  const userInitials = useMemo(() => {
    if (userLabel.name) {
      const parts = userLabel.name.trim().split(/\s+/).filter(Boolean)
      if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      }
      return parts[0][0].toUpperCase()
    }
    if (userLabel.email) {
      return userLabel.email[0].toUpperCase()
    }
    return '?'
  }, [userLabel.email, userLabel.name])

  const resolveAvatarUrl = useCallback((raw: string) => {
    if (!raw) return ''
    if (raw.startsWith('http')) return raw
    return `${getBackendUrl()}${raw.startsWith('/') ? raw : `/${raw}`}`
  }, [])

  const checkTopCoderStatus = useCallback(async () => {
    try {
      const result = await apiFetch<unknown>('/v2/api/leaderboard/main/api/top', { method: 'GET' })

      if (!Array.isArray(result) || userLabel.id == null) {
        setTopCoderData(null)
        return
      }

      const placeIndex = result.findIndex((entry) => {
        if (!entry || typeof entry !== 'object') return false
        const record = entry as Record<string, unknown>
        const userIdRaw = record.userId ?? record.user_id
        return Number(userIdRaw) === Number(userLabel.id)
      })

      if (placeIndex < 0 || placeIndex > 2) {
        setTopCoderData(null)
        return
      }

      const entry = result[placeIndex] as Record<string, unknown>
      const medalPlace = (placeIndex + 1) as 1 | 2 | 3

      setTopCoderData({
        medalPlace,
        medalLabel: medalPlace === 1 ? '1st Place' : medalPlace === 2 ? '2nd Place' : '3rd Place',
        duration: getStringField(entry.duration_text),
        linesOfCode: Number(entry.lines_of_code) || 0,
        topLanguage: getStringField(entry.top_language),
      })
    } catch {
      setTopCoderData(null)
    }
  }, [apiFetch, userLabel.id])

  const refreshDeleteStatus = useCallback(async () => {
    try {
      const result = await apiFetch<{ status?: string }>(
        '/v4/api/v1/api/what/is/my/status/delete/my/account/',
        { method: 'GET' },
      )
      const status = (result?.status || 'none') as DeleteAccountStatus
      setDeleteStatus(status)
    } catch {
      setDeleteStatus('none')
    }
  }, [apiFetch])

  const refreshPublicProfile = useCallback(async () => {
    try {
      const result = await apiFetch<unknown>('/api/get/my/bio', { method: 'GET' })
      setPublicProfile(toPublicProfile(result))
    } catch (error) {
      if (!isNotFoundError(error)) {
        setPublicProfile(initialPublicProfile)
        return
      }

      setPublicProfile(initialPublicProfile)
    }
  }, [apiFetch])

  const load = useCallback(async () => {
    setIsLoading(true)
    setError('')

    const minLoad = new Promise((resolve) => window.setTimeout(resolve, 800))

    try {
      const [userResult, statsResult] = await Promise.all([getCurrentUser(), getDashboardStats(), minLoad])

      if (userResult.success) {
        const record = (userResult.data ?? {}) as Record<string, unknown>
        setApiToken(getStringField(record.apiToken))
        setAvatarUrl(resolveAvatarUrl(getStringField(record.avatar)))
      }

      if (statsResult.success) {
        setStats(statsResult.data as DashboardStats)
      }

      try {
        const headers: Record<string, string> = {}
        if (userLabel.id != null) {
          headers.id = String(userLabel.id)
        }
        const result = await apiFetch<{ lastLogin?: string } | string>('/api/mys-api/last-login', {
          method: 'GET',
          headers,
        })
        if (typeof result === 'string') {
          setLastLogin(result)
        } else {
          setLastLogin(result?.lastLogin || '')
        }
      } catch {
        setLastLogin('')
      }

      await refreshPublicProfile()
      await refreshDeleteStatus()
      await checkTopCoderStatus()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load profile'))
    } finally {
      setIsLoading(false)
    }
  }, [
    apiFetch,
    checkTopCoderStatus,
    getCurrentUser,
    getDashboardStats,
    refreshDeleteStatus,
    refreshPublicProfile,
    resolveAvatarUrl,
    userLabel.id,
  ])

  const hasLoadedOnce = useRef(false)
  useEffect(() => {
    if (hasLoadedOnce.current) return
    hasLoadedOnce.current = true
    void load()
  }, [load])

  const uploadAvatar = useCallback(async (file: File) => {
    setIsUploadingAvatar(true)
    setError('')

    try {
      const token = getCookie('auth_token')
      const formData = new FormData()
      formData.append('avatar', file)

      const headers = new Headers()
      headers.set('ngrok-skip-browser-warning', 'true')
      if (token) headers.set('Authorization', `Bearer ${token}`)

      const response = await fetch(`${getBackendUrl()}/api/user/upload-avatar`, {
        method: 'POST',
        headers,
        body: formData,
        credentials: 'include',
      })

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string }
        throw new Error(payload.error || `HTTP error! status: ${response.status}`)
      }

      const payload = (await response.json().catch(() => ({}))) as { avatar?: string }
      const resolved = resolveAvatarUrl(payload.avatar || '')
      setAvatarUrl(resolved)
      await getCurrentUser()
    } catch (err) {
      setError(getErrorMessage(err, 'Error uploading avatar'))
    } finally {
      setIsUploadingAvatar(false)
    }
  }, [getCurrentUser, resolveAvatarUrl])

  const generateToken = useCallback(async () => {
    setIsGeneratingToken(true)
    setError('')
    try {
      const result = await apiFetch<{ token?: string }>('/api/user/token', { method: 'POST' })
      if (result?.token) setApiToken(result.token)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to generate token'))
    } finally {
      setIsGeneratingToken(false)
    }
  }, [apiFetch])

  const startDeleteAccount = useCallback(async () => {
    if (userLabel.id == null) {
      setError('User id missing')
      return
    }
    setIsDeletingAccount(true)
    setError('')
    try {
      await apiFetch('/v4/api/v1/api/start/users/delete/', {
        method: 'POST',
        body: JSON.stringify({ user_id: userLabel.id }),
      })
      await refreshDeleteStatus()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to send delete request'))
    } finally {
      setIsDeletingAccount(false)
    }
  }, [apiFetch, refreshDeleteStatus, userLabel.id])

  const stopDeleteAccount = useCallback(async () => {
    if (userLabel.id == null) {
      setError('User id missing')
      return
    }
    setIsDeletingAccount(true)
    setError('')
    try {
      await apiFetch('/v4/api/v1/api/stop/delete/my/account/', {
        method: 'POST',
        body: JSON.stringify({ user_id: userLabel.id }),
      })
      await refreshDeleteStatus()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to stop delete request'))
    } finally {
      setIsDeletingAccount(false)
    }
  }, [apiFetch, refreshDeleteStatus, userLabel.id])

  return {
    apiToken,
    avatarUrl,
    deleteStatus,
    error,
    formatDate,
    formatTime,
    generateToken,
    isDeletingAccount,
    isGeneratingToken,
    isLoading,
    isUploadingAvatar,
    lastLogin,
    load,
    startDeleteAccount,
    stats,
    stopDeleteAccount,
    topCoderData,
    uploadAvatar,
    publicProfile,
    userInitials,
    userLabel,
  }
}
