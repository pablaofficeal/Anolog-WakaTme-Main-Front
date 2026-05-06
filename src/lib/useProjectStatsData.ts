import { useEffect, useRef, useState } from 'react'
import { useStats } from './useStats'
import { useStatsWsTick } from './useStatsWsTick'

export type ProjectStatsPeriod = 'day' | 'week' | 'month' | 'year'

export type ProjectStatsItem = {
  createdAt: string
  email: string
  id: number
  path: string
  projectName: string
  userId: number
  value: number
}

const VALID_PERIODS: ProjectStatsPeriod[] = ['day', 'week', 'month', 'year']

const normalizeProject = (item: any): ProjectStatsItem | null => {
  const projectName = typeof item?.project_name === 'string'
    ? item.project_name
    : typeof item?.projectName === 'string'
      ? item.projectName
      : ''

  if (!projectName) {
    return null
  }

  return {
    createdAt: String(item?.created_at ?? item?.createdAt ?? ''),
    email: String(item?.email ?? ''),
    id: Number(item?.id ?? 0),
    path: String(item?.path ?? ''),
    projectName,
    userId: Number(item?.user_id ?? item?.userId ?? 0),
    value: Number(item?.value ?? 0),
  }
}

const groupProjects = (items: ProjectStatsItem[]) => {
  const grouped = new Map<string, ProjectStatsItem>()

  for (const item of items) {
    const key = `${item.projectName}::${item.path}`
    const current = grouped.get(key)

    if (!current) {
      grouped.set(key, { ...item })
      continue
    }

    const nextCreatedAt = item.createdAt > current.createdAt ? item.createdAt : current.createdAt

    grouped.set(key, {
      ...current,
      createdAt: nextCreatedAt,
      email: current.email || item.email,
      id: current.id || item.id,
      userId: current.userId || item.userId,
      value: current.value + item.value,
    })
  }

  return Array.from(grouped.values()).sort((left, right) => right.value - left.value)
}

export const useProjectStatsData = (
  enabled = true,
  initialPeriod: ProjectStatsPeriod = 'week',
) => {
  const { getProjectStats } = useStats()
  const wsTick = useStatsWsTick()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [projects, setProjects] = useState<ProjectStatsItem[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<ProjectStatsPeriod>(initialPeriod)
  const hasLoaded = useRef(false)
  const isFetching = useRef(false)
  const lastWsRefreshAt = useRef(0)

  const load = async (period: ProjectStatsPeriod, silent = false) => {
    if (isFetching.current) return
    isFetching.current = true

    if (!silent) {
      setIsLoading(true)
    }
    setError('')

    const result = await getProjectStats(period)

    if (!result.success) {
      setError(result.error || 'Failed to load project stats')
      if (!silent) {
        setIsLoading(false)
      }
      isFetching.current = false
      return
    }

    const raw = result.data
    const items = Array.isArray(raw) ? raw : (raw as any)?.data ?? []

    setProjects(
      groupProjects(
        items
          .map(normalizeProject)
          .filter((item: ProjectStatsItem | null): item is ProjectStatsItem => item !== null),
      ),
    )

    if (!silent) {
      setIsLoading(false)
    }
    hasLoaded.current = true
    isFetching.current = false
  }

  useEffect(() => {
    if (!enabled) return

    const safePeriod = VALID_PERIODS.includes(selectedPeriod) ? selectedPeriod : 'week'
    const silent = hasLoaded.current && wsTick > 0

    if (silent) {
      const now = Date.now()
      if (now - lastWsRefreshAt.current < 2_000) {
        return
      }
      lastWsRefreshAt.current = now
    }

    void load(safePeriod, silent)
  }, [enabled, selectedPeriod, wsTick])

  const changePeriod = (period: ProjectStatsPeriod) => {
    setSelectedPeriod(period)
  }

  return {
    changePeriod,
    error,
    isLoading,
    projects,
    selectedPeriod,
  }
}
