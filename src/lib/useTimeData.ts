import { useEffect, useRef, useState } from 'react'
import { useStats } from './useStats'
import { useStatsWsTick } from './useStatsWsTick'

export type TimeDataItem = {
  hour: number
  value: number
}

export const useTimeData = (enabled = true) => {
  const { getTimeStats } = useStats()
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState<TimeDataItem[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const hasLoaded = useRef(false)

  const load = async (period: string) => {
    setIsLoading(true)
    setError('')

    const result = await getTimeStats(period)

    if (!result.success) {
      setError(result.error || 'Failed to load time data')
      setIsLoading(false)
      return
    }

    const raw = result.data
    const items = Array.isArray(raw) ? raw : (raw as any)?.data ?? []

    setData(
      items
        .filter((item: any) => item && item.hour !== undefined)
        .map((item: any) => ({
          hour: Number(item.hour),
          value: Number(item.value ?? item.total ?? item.seconds ?? item.minutes ?? 0),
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
