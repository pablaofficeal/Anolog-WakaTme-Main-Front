type Listener = () => void

let tick = 0
const listeners = new Set<Listener>()
let lastBumpAt = 0
const MIN_BUMP_INTERVAL_MS = 1500

export const getStatsWsTick = () => tick

export const bumpStatsWsTick = () => {
  const now = Date.now()
  if (now - lastBumpAt < MIN_BUMP_INTERVAL_MS) {
    return
  }

  lastBumpAt = now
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
