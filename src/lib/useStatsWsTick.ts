import { useSyncExternalStore } from 'react'
import { getStatsWsTick, subscribeStatsWsTick } from './statsWebSocket'

export const useStatsWsTick = () =>
  useSyncExternalStore(subscribeStatsWsTick, getStatsWsTick, () => 0)

