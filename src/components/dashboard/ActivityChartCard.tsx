import ReactECharts from 'echarts-for-react'
import type { ActivityDataItem } from '../../lib/useActivityData'

type Props = {
  data: ActivityDataItem[]
  error: string
  isLoading: boolean
  selectedPeriod: string
  onChangePeriod: (period: string) => void
}

const PERIODS = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

function ActivityChartCard({ data, error, isLoading, selectedPeriod, onChangePeriod }: Props) {
  const category = data.map((item) => {
    const d = new Date(item.date)
    return `${d.getDate()}.${d.getMonth() + 1}`
  })

  const values = data.map((item) => item.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
      textStyle: { color: '#e1e1e6', fontSize: 13 },
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: 'rgba(255,255,255,0.15)',
          width: 1,
          type: 'dashed',
        },
      },
      formatter: (params: any) => {
        const p = Array.isArray(params) ? params[0] : params
        const val = p.value
        const hours = Math.floor(val / 3600)
        const mins = Math.floor((val % 3600) / 60)
        const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
        return `
          <div style="font-weight:600;margin-bottom:4px">${p.name}</div>
          <div style="color:rgba(225,225,230,0.7)">Activity: <span style="color:#fff;font-weight:700">${timeStr}</span></div>
        `
      },
    },
    grid: {
      left: '2%',
      right: '2%',
      bottom: '3%',
      top: '8%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: category,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#6b7280',
        fontSize: 11,
        rotate: category.length > 14 ? 45 : 0,
      },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#6b7280',
        fontSize: 11,
        formatter: (v: number) => {
          if (v >= 3600) return `${Math.floor(v / 3600)}h`
          if (v >= 60) return `${Math.floor(v / 60)}m`
          return `${v}`
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255,255,255,0.04)',
          type: 'dashed',
        },
      },
    },
    series: [
      {
        name: 'Activity',
        type: 'line',
        smooth: 0.5,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: false,
        lineStyle: {
          color: '#4c00ff',
          width: 2.5,
        },
        itemStyle: {
          color: '#8b5cf6',
          borderColor: '#ffffff',
          borderWidth: 2,
        },
        emphasis: {
          showSymbol: true,
          scale: true,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(34, 7, 99, 0.97)' },
              { offset: 0.6, color: 'rgba(28, 116, 73, 0.5)' },
              { offset: 1, color: 'rgba(139,92,246,0.0)' },
            ],
          },
        },
        data: values,
      },
    ],
  }

  return (
    <section className="dashboard-card dashboard-echarts-card">
      <div className="dashboard-echarts-header">
        <h2 className="dashboard-echarts-title">Activity by day</h2>
        <div className="dashboard-period-tabs">
          {PERIODS.map((p) => (
            <button
              className={`dashboard-period-tab ${selectedPeriod === p.value ? 'is-active' : ''}`}
              key={p.value}
              onClick={() => onChangePeriod(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty">
          <p>Loading activity...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="dashboard-chart-empty">
          <p>No activity data available.</p>
        </div>
      ) : (
        <ReactECharts
          option={option}
          style={{ height: 240, width: '100%' }}
          theme="dark"
        />
      )}
    </section>
  )
}

export default ActivityChartCard