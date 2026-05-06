import { apiFetch, getErrorMessage } from './useApi'

export type StatsResult<T> =
  | { data: T; success: true }
  | { error: string; success: false }

const withStatsResult = async <T>(request: Promise<T>): Promise<StatsResult<T>> => {
  try {
    const data = await request
    return { data, success: true }
  } catch (error) {
    return {
      error: getErrorMessage(error, 'Error server'),
      success: false,
    }
  }
}

export const useStats = () => {
  const getDashboardStats = async () =>
    withStatsResult(apiFetch<unknown>('/api/stats/dashboard'))

  const getActivityHistory = async (period = 'week') =>
    withStatsResult(apiFetch<unknown>(`/api/stats/activity?period=${period}`))

  const getLanguageStats = async () =>
    withStatsResult(apiFetch<unknown>('/api/stats/languages'))

  const getProjectStats = async (period = 'week') =>
    withStatsResult(apiFetch<unknown>(`/api/stats/projects?period=${period}`))

  const getTimeStats = async (period = 'week') =>
    withStatsResult(apiFetch<unknown>(`/api/stats/time?period=${period}`))

  return {
    getActivityHistory,
    getDashboardStats,
    getLanguageStats,
    getProjectStats,
    getTimeStats,
  }
}

export type StatsSnapshot = {
  dashboard: unknown | null
  activity: { [period: string]: unknown }
  languages: unknown | null
  time: { [period: string]: unknown }
}

const statsSnapshot: StatsSnapshot = {
  dashboard: null,
  activity: {},
  languages: null,
  time: {},
}

export const getStatsSnapshot = () => statsSnapshot

export const updateStatsSnapshot = (partial: Partial<StatsSnapshot>) => {
  if (partial.dashboard !== undefined) {
    statsSnapshot.dashboard = partial.dashboard
  }
  if (partial.languages !== undefined) {
    statsSnapshot.languages = partial.languages
  }
  if (partial.activity) {
    statsSnapshot.activity = {
      ...statsSnapshot.activity,
      ...partial.activity,
    }
  }
  if (partial.time) {
    statsSnapshot.time = {
      ...statsSnapshot.time,
      ...partial.time,
    }
  }
}
