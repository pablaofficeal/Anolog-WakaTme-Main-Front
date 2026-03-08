export const useDashboardPage = () => {
    const error = ref('')
    const stats = ref<any>(null)
    const activityData = ref<any[]>([])
    const languageData = ref<any[]>([])
    const timeData = ref<any[]>([])
    const selectedPeriod = ref('week')

    const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
        const config = useRuntimeConfig()
        const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'
        const authToken = useCookie('auth_token')

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': 'true',
            ...(options.headers as Record<string, string> || {})
        }

        if (authToken.value) {
            headers.Authorization = `Bearer ${authToken.value}`
        }

        const response = await fetch(`${backendUrl}${endpoint}`, {
            ...options,
            headers,
            credentials: 'include'
        })

        if (!response.ok) {
            const parsedError = await response.json().catch(() => ({ message: 'Server error' }))
            throw new Error(parsedError.message || `HTTP error! status: ${response.status}`)
        }

        return response.json()
    }

    const getDashboardStats = async () => {
        try {
            const data = await apiFetch('/api/stats/dashboard')
            return { success: true, data }
        } catch (caughtError: any) {
            return { success: false, error: caughtError.message }
        }
    }

    const getActivityHistory = async (period: string = 'week') => {
        try {
            const data = await apiFetch(`/api/stats/activity?period=${period}`)
            return { success: true, data }
        } catch (caughtError: any) {
            return { success: false, error: caughtError.message }
        }
    }

    const getLanguageStats = async () => {
        try {
            const data = await apiFetch('/api/stats/languages')
            return { success: true, data }
        } catch (caughtError: any) {
            return { success: false, error: caughtError.message }
        }
    }

    const getTimeStats = async (period: string = 'week') => {
        try {
            const data = await apiFetch(`/api/stats/time?period=${period}`)
            return { success: true, data }
        } catch (caughtError: any) {
            return { success: false, error: caughtError.message }
        }
    }

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600)
        const minutes = Math.floor((seconds % 3600) / 60)
        return `${hours}H ${minutes}M`
    }

    const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num)

    const loadStats = async () => {
        error.value = ''

        try {
            const [dashboardResult, activityResult, languageResult, timeResult] = await Promise.all([
                getDashboardStats(),
                getActivityHistory(selectedPeriod.value),
                getLanguageStats(),
                getTimeStats(selectedPeriod.value)
            ])

            if (dashboardResult.success) {
                stats.value = dashboardResult.data
            }

            if (activityResult.success) {
                activityData.value = activityResult.data
            }

            if (languageResult.success) {
                languageData.value = languageResult.data.languages || []
            }

            if (timeResult.success) {
                timeData.value = timeResult.data
            }

            if (!dashboardResult.success && !activityResult.success) {
                error.value = 'Failed to load data'
            }
        } catch (caughtError: any) {
            error.value = caughtError.message || 'Error loading data'
        }
    }

    const statsWsTick = useState<number>('statsWsTick', () => 0)
    let refreshTimer: ReturnType<typeof setTimeout> | undefined

    watch(statsWsTick, () => {
        if (refreshTimer) {
            clearTimeout(refreshTimer)
        }
        refreshTimer = setTimeout(() => {
            loadStats()
        }, 250)
    })

    onMounted(() => {
        loadStats()
    })

    onBeforeUnmount(() => {
        if (refreshTimer) {
            clearTimeout(refreshTimer)
        }
    })

    return {
        error,
        stats,
        activityData,
        languageData,
        timeData,
        selectedPeriod,
        formatTime,
        formatNumber,
        loadStats
    }
}
