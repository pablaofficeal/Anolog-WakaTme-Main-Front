import { useSyncExternalStore } from 'react'
import { getStatsWsTick, subscribeStatsWsTick } from './statsWsTick'

export const useStatsWsTick = () =>
  useSyncExternalStore(subscribeStatsWsTick, getStatsWsTick, () => 0)

