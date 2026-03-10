export type LanguageChartItem = {
  color: string
  label: string
  percentage: number
  value: number
}

export type NormalizedLanguageStats = {
  items: LanguageChartItem[]
  rawCount: number
  skippedCount: number
  source: 'array' | 'languages' | 'unknown'
  totalValue: number
}

const CHART_COLORS = [
  '#ee6666',
  '#73c0de',
  '#3ba272',
  '#fc8452',
  '#9a60b4',
  '#ea7ccc',
  '#5470c6',
  '#91cc75',
]

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const readString = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]

    if (typeof value === 'string' && value.trim()) {
      return value.trim()
    }
  }

  return null
}

const readNumber = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]

    if (typeof value === 'number' && Number.isFinite(value)) {
      return value
    }

    if (typeof value === 'string') {
      const parsed = Number(value)

      if (Number.isFinite(parsed)) {
        return parsed
      }
    }
  }

  return null
}

const getItemsSource = (payload: unknown) => {
  if (Array.isArray(payload)) {
    return {
      items: payload,
      source: 'array' as const,
    }
  }

  if (isRecord(payload) && Array.isArray(payload.languages)) {
    return {
      items: payload.languages,
      source: 'languages' as const,
    }
  }

  return {
    items: [],
    source: 'unknown' as const,
  }
}

export const normalizeLanguageStats = (payload: unknown): NormalizedLanguageStats => {
  const { items, source } = getItemsSource(payload)
  let skippedCount = 0

  const parsed = items
    .map((item, index) => {
      if (!isRecord(item)) {
        skippedCount += 1
        return null
      }

      const label = readString(item, ['language', 'name', 'label', 'title']) || `Unknown ${index + 1}`
      const value = readNumber(item, ['value', 'hours', 'time', 'total', 'seconds', 'total_seconds'])

      if (value === null || value <= 0) {
        skippedCount += 1
        return null
      }

      return {
        label,
        value,
      }
    })
    .filter((item): item is { label: string; value: number } => item !== null)
    .sort((left, right) => right.value - left.value)

  const totalValue = parsed.reduce((sum, item) => sum + item.value, 0)

  return {
    items: parsed.map((item, index) => ({
      color: CHART_COLORS[index % CHART_COLORS.length],
      label: item.label,
      percentage: totalValue > 0 ? Number(((item.value / totalValue) * 100).toFixed(1)) : 0,
      value: item.value,
    })),
    rawCount: items.length,
    skippedCount,
    source,
    totalValue,
  }
}

export const formatLanguageMetric = (value: number) =>
  new Intl.NumberFormat('en-US', {
    maximumFractionDigits: value >= 100 ? 0 : 1,
  }).format(value)
