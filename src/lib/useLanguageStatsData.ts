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

  useEffect(() => {
    if (!enabled) {
      return
    }

    const loadLanguageStats = async () => {
      setIsLoading(true)
      setError('')

      const result = await getLanguageStats()

      if (!result.success) {
        setError(result.error || 'Failed to load language stats')
        setIsLoading(false)
        return
      }

      setStats(normalizeLanguageStats(result.data))
      setIsLoading(false)
    }

    void loadLanguageStats()
    hasLoaded.current = true
  }, [enabled, getLanguageStats, wsTick])

  return {
    error,
    isLoading,
    stats,
  }
}
