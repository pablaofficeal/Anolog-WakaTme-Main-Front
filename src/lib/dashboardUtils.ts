import type { ActivityDataItem } from './useActivityData'
import type { NormalizedLanguageStats } from './languageStats'
import type { ProjectStatsItem } from './useProjectStatsData'

const toDateKey = (value: Date) => {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const computeCodingStreak = (data: ActivityDataItem[]) => {
  const activeDates = new Set<string>()

  data.forEach((item) => {
    const normalized = item.date.trim().slice(0, 10)
    if ((Number(item.value) || 0) > 0 && normalized) {
      activeDates.add(normalized)
    }
  })

  if (activeDates.size === 0) return 0

  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  if (!activeDates.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }

  let streak = 0

  while (activeDates.has(toDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

export const formatPrimaryTechStack = (stats: NormalizedLanguageStats | null) => {
  if (!stats || stats.items.length === 0) return '—'

  const labels = stats.items.slice(0, 2).map((item) => item.label)
  return labels.join(' / ')
}

export type ProjectStatus = 'active' | 'recent' | 'stale'

export const getProjectStatus = (project: ProjectStatsItem): ProjectStatus => {
  const createdAt = project.createdAt ? new Date(project.createdAt) : null
  const createdAtMs = createdAt && !Number.isNaN(createdAt.getTime()) ? createdAt.getTime() : 0
  const ageMs = createdAtMs > 0 ? Date.now() - createdAtMs : Number.POSITIVE_INFINITY

  if (ageMs <= 24 * 60 * 60 * 1000) return 'active'
  if (ageMs <= 7 * 24 * 60 * 60 * 1000) return 'recent'
  return 'stale'
}

export const projectStatusLabel: Record<ProjectStatus, string> = {
  active: 'Active',
  recent: 'Recent',
  stale: 'Stale',
}

export const formatTotalCodingTime = (seconds: number) => {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const formattedHours = new Intl.NumberFormat('en-US').format(hours)

  if (minutes <= 0) return `${formattedHours}h`
  return `${formattedHours}h ${minutes}m`
}
