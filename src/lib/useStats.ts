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

  const getTimeStats = async (period = 'week') =>
    withStatsResult(apiFetch<unknown>(`/api/stats/time?period=${period}`))

  return {
    getActivityHistory,
    getDashboardStats,
    getLanguageStats,
    getTimeStats,
  }
}
