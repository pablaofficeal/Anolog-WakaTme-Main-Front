import { useCallback, useEffect, useRef, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'

type StatusType = '' | 'error' | 'success'
type SectionKey = 'identity' | 'location' | 'password' | 'profile'

type CurrentUserResponse = {
  email?: string
  name?: string
}

type PersonalProfileResponse = {
  bio?: string
  city?: string
  city_short_title?: string
  cityShortTitle?: string
  city_timezone?: string
  cityTimezone?: string
  country?: string
  country_code?: string
  countryCode?: string
  id?: number
  is_hireable?: boolean
  isHireable?: boolean
  location?: string
  state?: string
  userId?: number
  website?: string
}

type PersonalProfilePayload = {
  bio?: string
  city?: string
  city_short_title?: string
  city_timezone?: string
  country?: string
  country_code?: string
  is_hireable?: boolean
  location?: string
  state?: string
  website?: string
}

type StatusState = {
  message: string
  type: StatusType
}

type SavingState = Record<SectionKey, boolean>
type StatusMap = Record<SectionKey, StatusState>

type AccountState = {
  email: string
  name: string
  newPassword: string
  oldPassword: string
}

type ProfileState = {
  bio: string
  city: string
  cityShortTitle: string
  cityTimezone: string
  country: string
  countryCode: string
  isHireable: boolean
  location: string
  state: string
  website: string
}

const PROFILE_GET_ENDPOINTS = ['/api/get/my/bio']

const PROFILE_CREATE_ENDPOINTS = ['/api/create/my/bio']

const PROFILE_UPDATE_ENDPOINTS = ['/api/update/my/bio']

const initialStatus = (): StatusState => ({
  message: '',
  type: '',
})

const initialStatuses = (): StatusMap => ({
  identity: initialStatus(),
  location: initialStatus(),
  password: initialStatus(),
  profile: initialStatus(),
})

const initialSavingState: SavingState = {
  identity: false,
  location: false,
  password: false,
  profile: false,
}

const initialAccount: AccountState = {
  email: '',
  name: '',
  newPassword: '',
  oldPassword: '',
}

const initialProfile: ProfileState = {
  bio: '',
  city: '',
  cityShortTitle: '',
  cityTimezone: '',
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

const hasPayloadValues = (payload: PersonalProfilePayload) =>
  Object.values(payload).some((value) => {
    if (typeof value === 'boolean') {
      return value
    }

    return String(value || '').trim().length > 0
  })

const toProfileForm = (value: PersonalProfileResponse | null) => ({
  bio: value?.bio || '',
  city: value?.city || '',
  cityShortTitle: value?.cityShortTitle || value?.city_short_title || '',
  cityTimezone: value?.cityTimezone || value?.city_timezone || '',
  country: value?.country || '',
  countryCode: value?.countryCode || value?.country_code || '',
  isHireable: Boolean(value?.isHireable ?? value?.is_hireable),
  location: value?.location || '',
  state: value?.state || '',
  website: value?.website || '',
})

const hasExistingProfileResponse = (value: PersonalProfileResponse | null) => {
  if (!value) {
    return false
  }

  if (typeof value.id === 'number' && value.id > 0) {
    return true
  }

  if (typeof value.userId === 'number' && value.userId > 0) {
    return true
  }

  return [
    value.bio,
    value.city,
    value.city_short_title,
    value.cityShortTitle,
    value.city_timezone,
    value.cityTimezone,
    value.country,
    value.country_code,
    value.countryCode,
    value.location,
    value.state,
    value.website,
  ].some((field) => String(field || '').trim().length > 0) || Boolean(value.isHireable ?? value.is_hireable)
}

export const usePersonalSettings = (enabled = true) => {
  const [account, setAccount] = useState<AccountState>(initialAccount)
  const [error, setError] = useState('')
  const [hasProfileRecord, setHasProfileRecord] = useState(false)
  const [isDeletingProfile, setIsDeletingProfile] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [profile, setProfile] = useState<ProfileState>(initialProfile)
  const [saving, setSaving] = useState(initialSavingState)
  const [savedIdentity, setSavedIdentity] = useState({ email: '', name: '' })
  const [statuses, setStatuses] = useState<StatusMap>(initialStatuses)
  const hasLoadedOnce = useRef(false)

  const setSectionStatus = useCallback((section: SectionKey, next: StatusState) => {
    setStatuses((current) => ({
      ...current,
      [section]: next,
    }))
  }, [])

  const setSectionSaving = useCallback((section: SectionKey, value: boolean) => {
    setSaving((current) => ({
      ...current,
      [section]: value,
    }))
  }, [])

  const setAccountField = useCallback((field: keyof AccountState, value: string) => {
    setAccount((current) => ({
      ...current,
      [field]: value,
    }))
  }, [])

  const setProfileField = useCallback(<Key extends keyof ProfileState>(
    field: Key,
    value: ProfileState[Key],
  ) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }))
  }, [])

  const requestFirstAvailable = useCallback(async <T>(
    endpoints: string[],
    options: RequestInit,
  ) => {
    let lastError: unknown = null

    for (const endpoint of endpoints) {
      try {
        return await apiFetch<T>(endpoint, options)
      } catch (error) {
        lastError = error

        if (isNotFoundError(error)) {
          continue
        }

        throw error
      }
    }

    throw lastError ?? new Error('Profile endpoint is unavailable')
  }, [apiFetch])

  const loadProfile = useCallback(async () => {
    for (const endpoint of PROFILE_GET_ENDPOINTS) {
      try {
        return await apiFetch<PersonalProfileResponse>(endpoint, { method: 'GET' })
      } catch (error) {
        if (isNotFoundError(error)) {
          continue
        }

        throw error
      }
    }

    return null
  }, [apiFetch])

  const load = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const [currentUserResult, rawProfileResult] = await Promise.all([
        apiFetch<CurrentUserResponse>('/api/auth/me')
          .then((data) => ({ data, success: true as const }))
          .catch((error) => ({
            error: getErrorMessage(error, 'Failed to load current user'),
            success: false as const,
          })),
        loadProfile(),
      ])

      if (!currentUserResult.success) {
        throw new Error(currentUserResult.error)
      }

      const profileResult = hasExistingProfileResponse(rawProfileResult) ? rawProfileResult : null

      const currentUser = currentUserResult.data as CurrentUserResponse
      const name = currentUser.name || ''
      const email = currentUser.email || ''

      setAccount((current) => ({
        ...current,
        email,
        name,
        newPassword: '',
        oldPassword: '',
      }))
      setSavedIdentity({ email, name })
      setProfile(toProfileForm(profileResult))
      setHasProfileRecord(Boolean(profileResult))
      setStatuses(initialStatuses())
    } catch (error) {
      setError(getErrorMessage(error, 'Failed to load personal settings'))
    } finally {
      setIsLoading(false)
    }
  }, [loadProfile])

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false)
      return
    }

    if (hasLoadedOnce.current) {
      return
    }

    hasLoadedOnce.current = true
    void load()
  }, [enabled, load])

  const saveIdentity = useCallback(async () => {
    setSectionSaving('identity', true)
    setSectionStatus('identity', initialStatus())
    setError('')

    try {
      const trimmedName = account.name.trim()
      const trimmedEmail = account.email.trim()
      const changedFields: string[] = []

      if (trimmedName !== savedIdentity.name) {
        await apiFetch('/api/user/update-name', {
          body: JSON.stringify({ name: trimmedName }),
          method: 'PUT',
        })
        changedFields.push('name')
      }

      if (trimmedEmail !== savedIdentity.email) {
        await apiFetch('/api/user/change-email', {
          body: JSON.stringify({ email: trimmedEmail }),
          method: 'PUT',
        })
        changedFields.push('email')
      }

      if (!changedFields.length) {
        setSectionStatus('identity', {
          message: 'Nothing changed yet',
          type: 'success',
        })
        return
      }

      setAccount((current) => ({
        ...current,
        email: trimmedEmail,
        name: trimmedName,
      }))
      setSavedIdentity({ email: trimmedEmail, name: trimmedName })
      setSectionStatus('identity', {
        message: 'Account data updated successfully',
        type: 'success',
      })
    } catch (error) {
      setSectionStatus('identity', {
        message: getErrorMessage(error, 'Failed to update account data'),
        type: 'error',
      })
    } finally {
      setSectionSaving('identity', false)
    }
  }, [account.email, account.name, savedIdentity.email, savedIdentity.name, setSectionSaving, setSectionStatus])

  const savePassword = useCallback(async () => {
    setSectionSaving('password', true)
    setSectionStatus('password', initialStatus())
    setError('')

    if (!account.oldPassword || !account.newPassword) {
      setSectionStatus('password', {
        message: 'Fill in both password fields',
        type: 'error',
      })
      setSectionSaving('password', false)
      return
    }

    try {
      await apiFetch('/api/change-password', {
        body: JSON.stringify({
          new_password: account.newPassword,
          old_password: account.oldPassword,
        }),
        method: 'PUT',
      })

      setAccount((current) => ({
        ...current,
        newPassword: '',
        oldPassword: '',
      }))

      setSectionStatus('password', {
        message: 'Password updated successfully',
        type: 'success',
      })
    } catch (error) {
      setSectionStatus('password', {
        message: getErrorMessage(error, 'Failed to update password'),
        type: 'error',
      })
    } finally {
      setSectionSaving('password', false)
    }
  }, [account.newPassword, account.oldPassword, apiFetch, setSectionSaving, setSectionStatus])

  const persistProfilePayload = useCallback(async (
    section: 'location' | 'profile',
    payload: PersonalProfilePayload,
    successMessage: string,
  ) => {
    setSectionSaving(section, true)
    setSectionStatus(section, initialStatus())
    setError('')

    if (!hasProfileRecord && !hasPayloadValues(payload)) {
      setSectionStatus(section, {
        message: 'Add at least one value before saving',
        type: 'error',
      })
      setSectionSaving(section, false)
      return
    }

    try {
      if (hasProfileRecord) {
        try {
          await requestFirstAvailable(PROFILE_UPDATE_ENDPOINTS, {
            body: JSON.stringify(payload),
            method: 'PATCH',
          })
        } catch (error) {
          if (!isNotFoundError(error)) {
            throw error
          }

          await requestFirstAvailable(PROFILE_CREATE_ENDPOINTS, {
            body: JSON.stringify(payload),
            method: 'POST',
          })
        }
      } else {
        try {
          await requestFirstAvailable(PROFILE_CREATE_ENDPOINTS, {
            body: JSON.stringify(payload),
            method: 'POST',
          })
        } catch (error) {
          const message = getErrorMessage(error, '').toLowerCase()

          if (!message.includes('409') && !message.includes('already exists')) {
            throw error
          }

          await requestFirstAvailable(PROFILE_UPDATE_ENDPOINTS, {
            body: JSON.stringify(payload),
            method: 'PATCH',
          })
        }
      }

      setHasProfileRecord(true)
      setSectionStatus(section, {
        message: successMessage,
        type: 'success',
      })
    } catch (error) {
      setSectionStatus(section, {
        message: getErrorMessage(error, 'Failed to save personal data'),
        type: 'error',
      })
    } finally {
      setSectionSaving(section, false)
    }
  }, [hasProfileRecord, requestFirstAvailable, setSectionSaving, setSectionStatus])

  const saveProfile = useCallback(async () => {
    await persistProfilePayload('profile', {
      bio: profile.bio.trim(),
      is_hireable: profile.isHireable,
      location: profile.location.trim(),
      website: profile.website.trim(),
    }, 'Personal details saved')
  }, [persistProfilePayload, profile.bio, profile.isHireable, profile.location, profile.website])

  const saveLocation = useCallback(async () => {
    await persistProfilePayload('location', {
      city: profile.city.trim(),
      city_short_title: profile.cityShortTitle.trim(),
      city_timezone: profile.cityTimezone.trim(),
      country: profile.country.trim(),
      country_code: profile.countryCode.trim(),
      state: profile.state.trim(),
    }, 'Location details saved')
  }, [persistProfilePayload, profile.city, profile.cityShortTitle, profile.cityTimezone, profile.country, profile.countryCode, profile.state])

  const deleteProfileBio = useCallback(async () => {
    setIsDeletingProfile(true)
    setSectionStatus('profile', initialStatus())
    setError('')

    try {
      await apiFetch('/api/delete/my/bio', { method: 'DELETE' })
      setProfile(initialProfile)
      setHasProfileRecord(false)
      setSectionStatus('profile', {
        message: 'Profile details deleted successfully',
        type: 'success',
      })
    } catch (error) {
      setSectionStatus('profile', {
        message: getErrorMessage(error, 'Failed to delete bio'),
        type: 'error',
      })
    } finally {
      setIsDeletingProfile(false)
    }
  }, [setSectionStatus])

  return {
    account,
    deleteProfileBio,
    error,
    hasProfileRecord,
    isDeletingProfile,
    isLoading,
    profile,
    saveIdentity,
    saveLocation,
    savePassword,
    saveProfile,
    saving,
    setAccountField,
    setProfileField,
    statuses,
  }
}
