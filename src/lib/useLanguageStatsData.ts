import { useEffect, useRef, useState } from 'react'
import { normalizeLanguageStats, type NormalizedLanguageStats } from './languageStats'
import { useStats } from './useStats'

export const useLanguageStatsData = (enabled = true) => {
  const { getLanguageStats } = useStats()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<NormalizedLanguageStats | null>(null)
  const hasLoaded = useRef(false)

  useEffect(() => {
    if (!enabled || hasLoaded.current) {
      return
    }

    hasLoaded.current = true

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
  }, [enabled, getLanguageStats])

  return {
    error,
    isLoading,
    stats,
  }
}
