export const DASHBOARD_ENTRY_LOADER_MS = 2500

const DASHBOARD_ENTRY_LOADER_STORAGE_KEY = 'dashboard-entry-loader'

type DashboardEntryLoaderRecord = {
  expiresAt?: number
  phase: 'active' | 'complete'
}

type DashboardEntryLoaderState = {
  remainingMs: number
  shouldShow: boolean
}

const readDashboardEntryLoaderRecord = (): DashboardEntryLoaderRecord | null => {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const rawValue = window.sessionStorage.getItem(DASHBOARD_ENTRY_LOADER_STORAGE_KEY)

    if (!rawValue) {
      return null
    }

    const parsedValue = JSON.parse(rawValue) as DashboardEntryLoaderRecord

    if (parsedValue.phase !== 'active' && parsedValue.phase !== 'complete') {
      return null
    }

    return parsedValue
  } catch {
    return null
  }
}

const writeDashboardEntryLoaderRecord = (value: DashboardEntryLoaderRecord) => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.sessionStorage.setItem(
      DASHBOARD_ENTRY_LOADER_STORAGE_KEY,
      JSON.stringify(value),
    )
  } catch {
    // Ignore storage write failures.
  }
}

const getNavigationType = () => {
  if (typeof window === 'undefined' || typeof window.performance === 'undefined') {
    return 'navigate'
  }

  const navigationEntry = window.performance.getEntriesByType('navigation')[0]

  if (!navigationEntry || !('type' in navigationEntry)) {
    return 'navigate'
  }

  return navigationEntry.type
}

export const getDashboardEntryLoaderState = (
  durationMs = DASHBOARD_ENTRY_LOADER_MS,
): DashboardEntryLoaderState => {
  const storedRecord = readDashboardEntryLoaderRecord()

  if (!storedRecord) {
    return {
      remainingMs: durationMs,
      shouldShow: true,
    }
  }

  if (storedRecord.phase === 'complete') {
    return {
      remainingMs: 0,
      shouldShow: false,
    }
  }

  const remainingMs = Math.max((storedRecord.expiresAt ?? 0) - Date.now(), 0)

  if (getNavigationType() === 'reload') {
    return {
      remainingMs: 0,
      shouldShow: false,
    }
  }

  return {
    remainingMs,
    shouldShow: remainingMs > 0,
  }
}

export const beginDashboardEntryLoader = (durationMs = DASHBOARD_ENTRY_LOADER_MS) => {
  const storedRecord = readDashboardEntryLoaderRecord()

  if (storedRecord?.phase === 'active') {
    const remainingMs = Math.max((storedRecord.expiresAt ?? 0) - Date.now(), 0)

    if (remainingMs > 0) {
      return remainingMs
    }
  }

  const expiresAt = Date.now() + durationMs

  writeDashboardEntryLoaderRecord({
    expiresAt,
    phase: 'active',
  })

  return durationMs
}

export const completeDashboardEntryLoader = () => {
  writeDashboardEntryLoaderRecord({
    phase: 'complete',
  })
}

export const resetDashboardEntryLoader = () => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.sessionStorage.removeItem(DASHBOARD_ENTRY_LOADER_STORAGE_KEY)
  } catch {
    // Ignore storage remove failures.
  }
}
