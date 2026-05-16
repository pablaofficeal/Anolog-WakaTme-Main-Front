import ReactECharts from 'echarts-for-react'
import type { ActivityDataItem } from '../../lib/useActivityData'
import { formatStatsTime } from '../../lib/useDashboardStatsData'

type Props = {
  data: ActivityDataItem[]
  error: string
  isLoading: boolean
}

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function buildWeekBuckets(data: ActivityDataItem[]) {
  const buckets = Array.from({ length: 7 }, () => 0)

  data.forEach((item) => {
    const parsed = new Date(item.date)
    if (Number.isNaN(parsed.getTime())) return
    const dayIndex = (parsed.getDay() + 6) % 7
    buckets[dayIndex] += Number(item.value) || 0
  })

  return buckets
}

function CodingIntensityCard({ data, error, isLoading }: Props) {
  const buckets = buildWeekBuckets(data)
  const maxBucket = Math.max(...buckets, 1)
  const peakIndex = buckets.findIndex((value) => value === maxBucket)

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6', fontSize: 13 },
      formatter: (params: { name: string; value: number }[]) => {
        const point = params[0]
        return `${point.name}<br/>${formatStatsTime(point.value)}`
      },
    },
    grid: {
      left: 0,
      right: 0,
      bottom: 0,
      top: 8,
      containLabel: false,
    },
    xAxis: {
      type: 'category',
      data: WEEKDAY_LABELS,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(225,225,230,0.55)',
        fontSize: 11,
        margin: 10,
      },
    },
    yAxis: {
      type: 'value',
      show: false,
      max: maxBucket * 1.15,
    },
    series: [
      {
        type: 'bar',
        data: buckets.map((value, index) => ({
          value,
          itemStyle: {
            color:
              index === peakIndex && value > 0
                ? '#e1e1e6'
                : 'rgba(255,255,255,0.14)',
            borderRadius: [8, 8, 0, 0],
          },
        })),
        barWidth: '36%',
      },
    ],
  }

  return (
    <section className="dashboard-card dashboard-echarts-card dashboard-intensity-card">
      <div className="dashboard-echarts-header">
        <h2 className="dashboard-echarts-title">Coding Intensity</h2>
      </div>

      {error ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>Loading intensity...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>No intensity data.</p>
        </div>
      ) : (
        <div className="dashboard-chart-canvas">
          <ReactECharts option={option} style={{ height: 200, width: '100%' }} />
        </div>
      )}
    </section>
  )
}

export default CodingIntensityCard
