import ReactECharts from 'echarts-for-react'
import type { ActivityDataItem } from '../../lib/useActivityData'
import { formatStatsTime } from '../../lib/useDashboardStatsData'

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

function ActivityChartCard({
  data,
  error,
  isLoading,
  selectedPeriod,
  onChangePeriod,
}: Props) {
  const category = data.map((item) => {
    const d = new Date(item.date)
    return `${d.getDate()}.${d.getMonth() + 1}`
  })

  const values = data.map((item) => item.value)

  const option = {
    backgroundColor: 'transparent',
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
      formatter: (params: { name: string; value: number }[]) => {
        const p = params[0]
        return `${p.name}<br/>Activity: ${formatStatsTime(p.value)}`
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
        color: 'rgba(225,225,230,0.45)',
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
        color: 'rgba(225,225,230,0.45)',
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
          color: '#4d9ef7',
          width: 2.5,
        },
        itemStyle: {
          color: '#4d9ef7',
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
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(77, 158, 247, 0.42)' },
              { offset: 0.65, color: 'rgba(77, 158, 247, 0.12)' },
              { offset: 1, color: 'rgba(77, 158, 247, 0)' },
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
              type="button"
              onClick={() => onChangePeriod(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>Loading activity...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="dashboard-chart-empty dashboard-chart-empty--inline">
          <p>No activity data available.</p>
        </div>
      ) : (
        <div className="dashboard-chart-canvas">
          <ReactECharts option={option} style={{ height: 220, width: '100%' }} />
        </div>
      )}
    </section>
  )
}

export default ActivityChartCard
