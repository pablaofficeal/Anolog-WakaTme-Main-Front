type Listener = () => void

let tick = 0
const listeners = new Set<Listener>()

export const getStatsWsTick = () => tick

export const bumpStatsWsTick = () => {
  tick += 1
  listeners.forEach((listener) => {
    try {
      listener()
    } catch {
    }
  })
}

export const subscribeStatsWsTick = (listener: Listener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

