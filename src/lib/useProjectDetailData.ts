import { useEffect, useRef, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import type { ProjectStatsPeriod } from './useProjectStatsData'

type RawProjectActivity = {
  created_at?: string
  createdAt?: string
  email?: string
  filename?: string
  fileName?: string
  hour?: number | string
  ide_name?: string
  ideName?: string
  language?: string
  lines?: number | string
  path?: string
  project_name?: string
  projectName?: string
  time?: number | string
  user_id?: number | string
  value?: number | string
}

export type ProjectDetailSummary = {
  activeDays: number
  email: string
  filesCount: number
  lastActivity: string
  path: string
  totalLines: number
  totalTime: number
  ideName: string
}

export type ProjectChartPoint = {
  label: string
  value: number
}

export type ProjectFilePoint = {
  lines: number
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
  ideName: '',
}

const toNumber = (value: unknown) => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return 0
}

const getString = (...values: unknown[]) => {
  for (const value of values) {
    if (typeof value === 'string' && value) return value
  }
  return ''
}

const getProjectName = (item: RawProjectActivity) =>
  getString(item.project_name, item.projectName)

const getFileName = (item: RawProjectActivity) =>
  getString(item.filename, item.fileName)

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
        const items = await apiFetch<RawProjectActivity[]>(`/api/stats/projects?period=${selectedPeriod}`)
        const safeItems = Array.isArray(items) ? items : []
        const projectActivities = safeItems.filter((item) => getProjectName(item) === projectName)
        const periodStart = getPeriodStart(selectedPeriod)
        const dayMap = new Map<string, number>()
        const hourMap = new Map<number, number>()
        const fileMap = new Map<string, { lines: number; value: number }>()
        const uniqueDays = new Set<string>()
        const uniqueFiles = new Set<string>()

        let lastActivity = ''
        let path = ''
        let totalLines = 0
        let totalTime = 0
        let ideName = ''

        for (const item of projectActivities) {
          const rawDate = getString(item.created_at, item.createdAt)
          const date = new Date(rawDate)
          if (Number.isNaN(date.getTime()) || date < periodStart) {
            continue
          }

          const timeValue = toNumber(item.value ?? item.time)
          const linesValue = toNumber(item.lines)
          const hourValue = toNumber(item.hour)
          const fileName = getFileName(item) || String(item.path ?? '')
          const dayKey = rawDate.slice(0, 10)

          totalTime += timeValue
          totalLines += linesValue

          if (fileName) {
            uniqueFiles.add(fileName)
            const current = fileMap.get(fileName) ?? { lines: 0, value: 0 }
            fileMap.set(fileName, {
              lines: current.lines + linesValue,
              value: current.value + timeValue,
            })
          }

          if (dayKey) {
            uniqueDays.add(dayKey)
            dayMap.set(dayKey, (dayMap.get(dayKey) ?? 0) + timeValue)
          }

          if (hourValue >= 0 && hourValue <= 23) {
            hourMap.set(hourValue, (hourMap.get(hourValue) ?? 0) + timeValue)
          }

          if (!path) {
            path = getString(item.path)
          }

          if (!ideName) {
            ideName = getString(item.ide_name, item.ideName)
          }

          if (rawDate && rawDate > lastActivity) {
            lastActivity = rawDate
          }
        }

        setSummary({
          activeDays: uniqueDays.size,
          email: getString(projectActivities[0]?.email),
          filesCount: uniqueFiles.size,
          lastActivity: lastActivity ? lastActivity.slice(0, 10) : '',
          path,
          totalLines,
          totalTime,
          ideName,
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
            .sort((left, right) => right[1].value - left[1].value)
            .map(([name, meta]) => ({
              lines: meta.lines,
              name,
              value: meta.value,
            })),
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