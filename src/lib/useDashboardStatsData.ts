import { useEffect, useRef, useState } from 'react'
import { useStats } from './useStats'
import { useStatsWsTick } from './useStatsWsTick'

export type DashboardStats = {
  activeDays: number
  todayLines: number
  todayTime: number
  totalLines: number
  totalTime: number
}

const EMPTY_DASHBOARD_STATS: DashboardStats = {
  activeDays: 0,
  todayLines: 0,
  todayTime: 0,
  totalLines: 0,
  totalTime: 0,
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const readNumber = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'number' && Number.isFinite(value)) return value
    if (typeof value === 'string') {
      const parsed = Number(value)
      if (Number.isFinite(parsed)) return parsed
    }
  }
  return 0
}

const readNestedRecord = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]
    if (isRecord(value)) return value
  }
  return null
}

const normalizeDashboardStats = (payload: unknown): DashboardStats => {
  if (!isRecord(payload)) {
    return EMPTY_DASHBOARD_STATS
  }

  const todayRecord = readNestedRecord(payload, [
    'today',
    'todayStats',
    'today_stats',
    'currentDay',
    'current_day',
  ]) ?? {}

  return {
    activeDays: readNumber(payload, ['activeDays', 'active_days']),
    todayLines:
      readNumber(payload, [
        'todayLines',
        'today_lines',
        'linesToday',
        'todayLinesOfCode',
        'today_lines_of_code',
        'todayCodeLines',
        'today_code_lines',
        'todayLOC',
        'today_loc',
      ]) ||
      readNumber(todayRecord, [
        'lines',
        'linesOfCode',
        'lines_of_code',
        'codeLines',
        'code_lines',
        'loc',
        'totalLines',
        'total_lines',
      ]),
    todayTime:
      readNumber(payload, ['todayTime', 'today_time']) ||
      readNumber(todayRecord, [
        'time',
        'seconds',
        'todayTime',
        'today_time',
        'totalTime',
        'total_time',
      ]),
    totalLines: readNumber(payload, ['totalLines', 'linesOfCode', 'lines_of_code']),
    totalTime: readNumber(payload, ['totalTime', 'total_time']),
  }
}

export const formatStatsNumber = (value: number) =>
  new Intl.NumberFormat('en-US').format(Number.isFinite(value) ? value : 0)

export const formatStatsTime = (seconds: number) => {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)

  if (hours <= 0) {
    return `${minutes}m`
  }

  if (minutes <= 0) {
    return `${hours}h`
  }

  return `${hours}h ${minutes}m`
}

export const useDashboardStatsData = (enabled = true) => {
  const { getDashboardStats } = useStats()
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats>(EMPTY_DASHBOARD_STATS)
  const hasLoaded = useRef(false)
  const isFetching = useRef(false)
  const lastWsRefreshAt = useRef(0)

  const load = async (silent = false) => {
    if (isFetching.current) return
    isFetching.current = true

    if (!silent) {
      setIsLoading(true)
    }
    setError('')

    try {
      const result = await getDashboardStats()

      if (!result.success) {
        setError(result.error || 'Failed to load dashboard stats')
        return
      }

      setStats(normalizeDashboardStats(result.data))
      hasLoaded.current = true
    } finally {
      if (!silent) {
        setIsLoading(false)
      }
      isFetching.current = false
    }
  }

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

    void load(silent)
  }, [enabled, wsTick])

  return { error, isLoading, stats }
}
