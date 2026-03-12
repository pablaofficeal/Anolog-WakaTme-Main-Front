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
  const isFetching = useRef(false)
  const lastWsRefreshAt = useRef(0)

  const load = async (period: string, silent = false) => {
    if (isFetching.current) return
    isFetching.current = true

    if (!silent) {
      setIsLoading(true)
    }
    setError('')

    const result = await getTimeStats(period)

    if (!result.success) {
      setError(result.error || 'Failed to load time data')
      if (!silent) {
        setIsLoading(false)
      }
      isFetching.current = false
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
    if (!silent) {
      setIsLoading(false)
    }
    hasLoaded.current = true
    isFetching.current = false
  }

  useEffect(() => {
    if (!enabled) return
    const silent = hasLoaded.current && wsTick > 0
    if (silent) {
      const now = Date.now()
      // Обновление по WebSocket-сигналу, но не чаще раза в 2 секунды
      if (now - lastWsRefreshAt.current < 2_000) {
        return
      }
      lastWsRefreshAt.current = now
    }
    void load(selectedPeriod, silent)
  }, [enabled, selectedPeriod, wsTick])

  const changePeriod = (period: string) => {
    setSelectedPeriod(period)
    void load(period, false)
  }

  return { data, error, isLoading, selectedPeriod, changePeriod }
}
