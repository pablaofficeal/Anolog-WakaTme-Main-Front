import { useEffect, useRef, useState } from 'react'
import { normalizeLanguageStats, type NormalizedLanguageStats } from './languageStats'
import { useStats } from './useStats'
import { useStatsWsTick } from './useStatsWsTick'

export const useLanguageStatsData = (enabled = true) => {
  const { getLanguageStats } = useStats()
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<NormalizedLanguageStats | null>(null)
  const hasLoaded = useRef(false)
  const isFetching = useRef(false)

  useEffect(() => {
    if (!enabled) {
      return
    }

    const loadLanguageStats = async () => {
      if (isFetching.current) return
      isFetching.current = true

      const silent = hasLoaded.current && wsTick > 0
      if (!silent) {
        setIsLoading(true)
      }
      setError('')

      const result = await getLanguageStats()

      if (!result.success) {
        setError(result.error || 'Failed to load language stats')
        if (!silent) {
          setIsLoading(false)
        }
        isFetching.current = false
        return
      }

      setStats(normalizeLanguageStats(result.data))
      if (!silent) {
        setIsLoading(false)
      }
      hasLoaded.current = true
      isFetching.current = false
    }

    void loadLanguageStats()
  }, [enabled, getLanguageStats, wsTick])

  return {
    error,
    isLoading,
    stats,
  }
}
