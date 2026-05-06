import { useEffect, useRef, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import type { ProjectStatsPeriod } from './useProjectStatsData'

type ExportActivity = {
  createdAt?: string
  date?: string
  filename?: string
  fileName?: string
  hour?: number | string
  language?: string
  lines?: number | string
  path?: string
  project_name?: string
  projectName?: string
  time?: number | string
}

type ExportPayload = {
  activities?: ExportActivity[]
  metadata?: {
    email?: string
  }
}

export type ProjectDetailSummary = {
  activeDays: number
  email: string
  filesCount: number
  lastActivity: string
  path: string
  totalLines: number
  totalTime: number
}

export type ProjectChartPoint = {
  label: string
  value: number
}

export type ProjectFilePoint = {
  name: string
  value: number
}

const EMPTY_SUMMARY: ProjectDetailSummary = {
  activeDays: 0,
  email: '',
  filesCount: 0,
  lastActivity: '',
  path: '',
  totalLines: 0,
  totalTime: 0,
}

const toNumber = (value: unknown) => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return 0
}

const getProjectName = (item: ExportActivity) =>
  typeof item.project_name === 'string'
    ? item.project_name
    : typeof item.projectName === 'string'
      ? item.projectName
      : ''

const getFileName = (item: ExportActivity) =>
  typeof item.filename === 'string'
    ? item.filename
    : typeof item.fileName === 'string'
      ? item.fileName
      : ''

const getPeriodStart = (period: ProjectStatsPeriod) => {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  switch (period) {
    case 'day':
      return new Date(todayStart.getFullYear(), todayStart.getMonth(), todayStart.getDate() - 1)
    case 'week':
      return new Date(todayStart.getFullYear(), todayStart.getMonth(), todayStart.getDate() - 7)
    case 'month':
      return new Date(todayStart.getFullYear(), todayStart.getMonth() - 1, todayStart.getDate())
    case 'year':
      return new Date(todayStart.getFullYear() - 1, todayStart.getMonth(), todayStart.getDate())
    default:
      return new Date(todayStart.getFullYear(), todayStart.getMonth(), todayStart.getDate() - 7)
  }
}

const formatDayLabel = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return `${date.getDate()}.${date.getMonth() + 1}`
}

export const useProjectDetailData = (
  projectName: string,
  enabled = true,
  initialPeriod: ProjectStatsPeriod = 'week',
) => {
  const [dailyData, setDailyData] = useState<ProjectChartPoint[]>([])
  const [error, setError] = useState('')
  const [fileData, setFileData] = useState<ProjectFilePoint[]>([])
  const [hourlyData, setHourlyData] = useState<ProjectChartPoint[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState<ProjectStatsPeriod>(initialPeriod)
  const [summary, setSummary] = useState<ProjectDetailSummary>(EMPTY_SUMMARY)
  const isFetching = useRef(false)

  useEffect(() => {
    if (!enabled || !projectName) return
    if (isFetching.current) return

    const load = async () => {
      isFetching.current = true
      setIsLoading(true)
      setError('')

      try {
        const payload = await apiFetch<ExportPayload>('/api/export/my-activity-data')
        const items = Array.isArray(payload?.activities) ? payload.activities : []
        const periodStart = getPeriodStart(selectedPeriod)
        const email = typeof payload?.metadata?.email === 'string' ? payload.metadata.email : ''
        const dayMap = new Map<string, number>()
        const hourMap = new Map<number, number>()
        const fileMap = new Map<string, number>()
        const uniqueDays = new Set<string>()
        const uniqueFiles = new Set<string>()

        let lastActivity = ''
        let path = ''
        let totalLines = 0
        let totalTime = 0

        for (const item of items) {
          if (getProjectName(item) !== projectName) {
            continue
          }

          const rawDate = typeof item.date === 'string' ? item.date : ''
          const date = new Date(rawDate)
          if (Number.isNaN(date.getTime()) || date < periodStart) {
            continue
          }

          const timeValue = toNumber(item.time)
          const linesValue = toNumber(item.lines)
          const hourValue = toNumber(item.hour)
          const fileName = getFileName(item) || String(item.path ?? '')
          const dayKey = rawDate.slice(0, 10)

          totalTime += timeValue
          totalLines += linesValue

          if (fileName) {
            uniqueFiles.add(fileName)
            fileMap.set(fileName, (fileMap.get(fileName) ?? 0) + timeValue)
          }

          if (dayKey) {
            uniqueDays.add(dayKey)
            dayMap.set(dayKey, (dayMap.get(dayKey) ?? 0) + timeValue)
          }

          if (hourValue >= 0 && hourValue <= 23) {
            hourMap.set(hourValue, (hourMap.get(hourValue) ?? 0) + timeValue)
          }

          if (!path && typeof item.path === 'string' && item.path) {
            path = item.path
          }

          const createdAt = typeof item.createdAt === 'string' ? item.createdAt : ''
          const candidate = createdAt || rawDate
          if (candidate && candidate > lastActivity) {
            lastActivity = candidate
          }
        }

        setSummary({
          activeDays: uniqueDays.size,
          email,
          filesCount: uniqueFiles.size,
          lastActivity: lastActivity ? lastActivity.slice(0, 10) : '',
          path,
          totalLines,
          totalTime,
        })
        setDailyData(
          Array.from(dayMap.entries())
            .sort(([left], [right]) => left.localeCompare(right))
            .map(([label, value]) => ({ label: formatDayLabel(label), value })),
        )
        setHourlyData(
          Array.from({ length: 24 }, (_, hour) => ({
            label: `${hour}:00`,
            value: hourMap.get(hour) ?? 0,
          })),
        )
        setFileData(
          Array.from(fileMap.entries())
            .sort((left, right) => right[1] - left[1])
            .slice(0, 10)
            .map(([name, value]) => ({ name, value })),
        )
      } catch (loadError) {
        setError(getErrorMessage(loadError, 'Failed to load project details'))
        setSummary(EMPTY_SUMMARY)
        setDailyData([])
        setHourlyData([])
        setFileData([])
      } finally {
        setIsLoading(false)
        isFetching.current = false
      }
    }

    void load()
  }, [enabled, projectName, selectedPeriod])

  const changePeriod = (period: ProjectStatsPeriod) => {
    setSelectedPeriod(period)
  }

  return {
    changePeriod,
    dailyData,
    error,
    fileData,
    hourlyData,
    isLoading,
    selectedPeriod,
    summary,
  }
}
