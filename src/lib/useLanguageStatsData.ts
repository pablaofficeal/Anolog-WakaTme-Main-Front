import { useEffect, useRef, useState, useCallback } from 'react'
import { normalizeLanguageStats, type NormalizedLanguageStats, type LanguagePeriod } from './languageStats'
import { apiFetch } from './useApi'

export const useLanguageStatsData = (enabled = true) => {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<NormalizedLanguageStats | null>(null)
  const [period, setPeriod] = useState<LanguagePeriod>('week')
  const hasLoaded = useRef(false)

  const load = useCallback(async (p: LanguagePeriod) => {
    setIsLoading(true)
    setError('')

    try {
      const data = await apiFetch<unknown>(`/api/stats/languages?period=${p}`)
      setStats(normalizeLanguageStats(data))
    } catch (err: any) {
      setError(err?.message || 'Failed to load language stats')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    if (hasLoaded.current) return
    hasLoaded.current = true
    void load(period)
  }, [enabled])

  const changePeriod = (p: LanguagePeriod) => {
    setPeriod(p)
    void load(p)
  }

  return { error, isLoading, stats, period, changePeriod }
}