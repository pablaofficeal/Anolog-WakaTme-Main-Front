import { useEffect, useRef, useState } from 'react'
import { useStats } from './useStats'

type LanguageStatsResponse = {
  languages?: unknown[]
}

export const useDashboardPage = () => {
  const [error, setError] = useState('')
  const [stats, setStats] = useState<unknown>(null)
  const [activityData, setActivityData] = useState<unknown[]>([])
  const [languageData, setLanguageData] = useState<unknown[]>([])
  const [timeData, setTimeData] = useState<unknown[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { getActivityHistory, getDashboardStats, getLanguageStats, getTimeStats } = useStats()

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}H ${minutes}M`
  }

  const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num)

  const loadStats = async () => {
    setError('')

    const [dashboardResult, activityResult, languageResult, timeResult] =
      await Promise.all([
        getDashboardStats(),
        getActivityHistory(selectedPeriod),
        getLanguageStats(),
        getTimeStats(selectedPeriod),
      ])

    if (dashboardResult.success) {
      setStats(dashboardResult.data)
    }

    if (activityResult.success && Array.isArray(activityResult.data)) {
      setActivityData(activityResult.data)
    }

    if (languageResult.success) {
      const payload = languageResult.data as LanguageStatsResponse
      setLanguageData(Array.isArray(payload.languages) ? payload.languages : [])
    }

    if (timeResult.success && Array.isArray(timeResult.data)) {
      setTimeData(timeResult.data)
    }

    if (!dashboardResult.success && !activityResult.success) {
      setError('Failed to load data')
    }
  }

  const scheduleRefresh = () => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current)
    }

    refreshTimerRef.current = setTimeout(() => {
      void loadStats()
    }, 250)
  }

  useEffect(() => {
    void loadStats()
  }, [selectedPeriod])

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current)
      }
    }
  }, [])

  return {
    activityData,
    error,
    formatNumber,
    formatTime,
    languageData,
    loadStats,
    scheduleRefresh,
    selectedPeriod,
    setSelectedPeriod,
    stats,
    timeData,
  }
}
