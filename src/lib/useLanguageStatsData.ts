import { useEffect, useRef, useState, useCallback } from 'react'
import { normalizeLanguageStats, type NormalizedLanguageStats, type LanguagePeriod } from './languageStats'
import { apiFetch } from './useApi'
import { useStatsWsTick } from './useStatsWsTick'

export const useLanguageStatsData = (enabled = true, initialPeriod: LanguagePeriod = 'week') => {
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<NormalizedLanguageStats | null>(null)
  const [period, setPeriod] = useState<LanguagePeriod>(initialPeriod)
  const hasLoaded = useRef(false)
  const isFetching = useRef(false)
  const lastWsRefreshAt = useRef(0)

  const load = useCallback(async (p: LanguagePeriod, silent = false) => {
    if (isFetching.current) return
    isFetching.current = true

    if (!silent) {
      setIsLoading(true)
    }
    setError('')

    try {
      const data = await apiFetch<unknown>(`/api/stats/languages?period=${p}`)
      setStats(normalizeLanguageStats(data))
    } catch (err: any) {
      setError(err?.message || 'Failed to load language stats')
    } finally {
      if (!silent) {
        setIsLoading(false)
      }
      isFetching.current = false
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const silent = hasLoaded.current && wsTick > 0

    if (silent) {
      const now = Date.now()
      if (now - lastWsRefreshAt.current < 2_000) {
        return
      }
      lastWsRefreshAt.current = now
    }

    hasLoaded.current = true
    void load(period, silent)
  }, [enabled, load, period, wsTick])

  const changePeriod = (p: LanguagePeriod) => {
    setPeriod(p)
  }

  return { error, isLoading, stats, period, changePeriod }
}
