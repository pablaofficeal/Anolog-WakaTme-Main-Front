export type LanguagePeriod = 'day' | 'week' | 'month' | 'year'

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
  '#4d9ef7',
  '#357de8',
  '#8ec0ff',
  '#5f87b2',
  '#73c0de',
  '#9a60b4',
  '#91cc75',
  '#fc8452',
]

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const readString = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return null
}

const readNumber = (record: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'number' && Number.isFinite(value)) return value
    if (typeof value === 'string') {
      const parsed = Number(value)
      if (Number.isFinite(parsed)) return parsed
    }
  }
  return null
}

const getItemsSource = (payload: unknown) => {
  if (Array.isArray(payload)) return { items: payload, source: 'array' as const }
  if (isRecord(payload) && Array.isArray(payload.languages)) return { items: payload.languages, source: 'languages' as const }
  return { items: [], source: 'unknown' as const }
}

export const normalizeLanguageStats = (payload: unknown): NormalizedLanguageStats => {
  const { items, source } = getItemsSource(payload)
  let skippedCount = 0

  const parsed = items
    .map((item, index) => {
      if (!isRecord(item)) { skippedCount += 1; return null }
      const label = readString(item, ['language', 'name', 'label', 'title']) || `Unknown ${index + 1}`
      const value = readNumber(item, ['value', 'hours', 'time', 'total', 'seconds', 'total_seconds'])
      if (value === null || value <= 0) { skippedCount += 1; return null }
      return { label, value }
    })
    .filter((item): item is { label: string; value: number } => item !== null)
    .sort((a, b) => b.value - a.value)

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

export const normalizeIDEStats = (payload: unknown): NormalizedLanguageStats => {
  console.log('Raw payload for IDE stats:', payload)
  const { items, source } = getItemsSource(payload)
  console.log('Extracted items from payload:', items)
  let skippedCount = 0
  const ideMap = new Map<string, number>()

  items.forEach((item, index) => {
    console.log(`Processing item ${index}:`, item)
    if (!isRecord(item)) {
      console.log(`Item ${index} is not a record`)
      skippedCount += 1
      return
    }
    const ideName = readString(item, ['ide_name', 'ideName', 'name', 'label', 'title']) || 'Unknown IDE'
    console.log(`Extracted ideName: ${ideName}`)
    const timeValue = readNumber(item, ['value', 'hours', 'time', 'total', 'seconds', 'total_seconds'])
    console.log(`Extracted timeValue: ${timeValue}`)
    if (timeValue === null || timeValue <= 0) {
      console.log(`Item ${index} has invalid timeValue`)
      skippedCount += 1
      return
    }
    ideMap.set(ideName, (ideMap.get(ideName) || 0) + timeValue)
    console.log(`Updated ideMap:`, Array.from(ideMap.entries()))
  })

  const parsed = Array.from(ideMap.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)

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