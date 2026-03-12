import { useEffect } from 'react'
import { useSyncExternalStore } from 'react'
import {
  attachStatsWebSocket,
  detachStatsWebSocket,
  getStatsWsTick,
  subscribeStatsWsTick,
} from './statsWebSocket'

export const useStatsWsTick = () => {
  // Включаем вебсокет только пока есть активный потребитель (страница / дашборд)
  useEffect(() => {
    attachStatsWebSocket()
    return () => {
      detachStatsWebSocket()
    }
  }, [])

  return useSyncExternalStore(subscribeStatsWsTick, getStatsWsTick, () => 0)
}

