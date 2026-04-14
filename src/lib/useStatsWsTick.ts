import { useEffect } from 'react'
import { useSyncExternalStore } from 'react'
import {
  attachStatsWebSocket,
  detachStatsWebSocket,
  getStatsWsTick,
  subscribeStatsWsTick,
} from './statsWebSocket'

const isBlogRoute = () => {
  if (typeof window === 'undefined') {
    return false
  }

  return window.location.pathname === '/blog' || window.location.pathname.startsWith('/blog/')
}

export const useStatsWsTick = () => {
  const skipSocket = isBlogRoute()

  useEffect(() => {
    if (skipSocket) {
      return
    }

    attachStatsWebSocket()
    return () => {
      detachStatsWebSocket()
    }
  }, [skipSocket])

  if (skipSocket) {
    return 0
  }

  return useSyncExternalStore(subscribeStatsWsTick, getStatsWsTick, () => 0)
}

