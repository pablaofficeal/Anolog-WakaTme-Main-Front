import { useEffect, useRef, useState } from 'react'
import { useStats } from './useStats'
import { useStatsWsTick } from './useStatsWsTick'

export type ActivityDataItem = {
  date: string
  value: number
}

export const useActivityData = (enabled = true) => {
  const { getActivityHistory } = useStats()
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState<ActivityDataItem[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const hasLoaded = useRef(false)

  const load = async (period: string) => {
    setIsLoading(true)
    setError('')

    const result = await getActivityHistory(period)

    if (!result.success) {
      setError(result.error || 'Failed to load activity data')
      setIsLoading(false)
      return
    }

    const raw = result.data
    const items = Array.isArray(raw) ? raw : (raw as any)?.data ?? []

    setData(
      items
        .filter((item: any) => item && typeof item.date === 'string')
        .map((item: any) => ({
          date: item.date as string,
          value: Number(item.value ?? item.total ?? item.seconds ?? 0),
        })),
    )
    setIsLoading(false)
  }

  useEffect(() => {
    if (!enabled) return
    void load(selectedPeriod)
    hasLoaded.current = true
  }, [enabled, selectedPeriod, wsTick])

  const changePeriod = (period: string) => {
    setSelectedPeriod(period)
    void load(period)
  }

  return { data, error, isLoading, selectedPeriod, changePeriod }
}
