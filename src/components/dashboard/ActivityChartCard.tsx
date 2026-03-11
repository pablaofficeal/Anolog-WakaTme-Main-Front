import ReactECharts from 'echarts-for-react'
import * as echarts from 'echarts'
import type { ActivityDataItem } from '../../lib/useActivityData'

type Props = {
  data: ActivityDataItem[]
  error: string
  isLoading: boolean
  selectedPeriod: string
  onChangePeriod: (period: string) => void
}

const PERIODS = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

function ActivityChartCard({ data, error, isLoading, selectedPeriod, onChangePeriod }: Props) {
  const category = data.map((item) => {
    const d = new Date(item.date)
    return `${d.getDate()}.${d.getMonth() + 1}`
  })

  const lineValues = data.map((item) => item.value)
  const barValues = data.map((item) => Math.max(0, item.value * 0.75))

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(14,14,16,0.92)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6' },
    },
    legend: {
      data: ['line', 'bar'],
      textStyle: { color: '#9ca3af' },
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: category,
      axisLine: { lineStyle: { color: '#6b7280' } },
      axisLabel: {
        color: '#9ca3af',
        fontSize: 11,
        rotate: category.length > 10 ? 45 : 0,
      },
    },
    yAxis: {
      type: 'value',
      splitLine: { show: false },
      axisLine: { lineStyle: { color: '#6b7280' } },
      axisLabel: { color: '#9ca3af', fontSize: 11 },
    },
    series: [
      {
        name: 'line',
        type: 'line',
        smooth: true,
        showAllSymbol: true,
        symbol: 'circle',
        symbolSize: 12,
        lineStyle: { color: '#8b5cf6', width: 3 },
        itemStyle: {
          color: '#ffffff',
          borderColor: '#8b5cf6',
          borderWidth: 3,
        },
        data: lineValues,
      },
      {
        name: 'bar',
        type: 'bar',
        barWidth: 12,
        itemStyle: {
          borderRadius: 4,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#14c8d4' },
            { offset: 1, color: '#43eec6' },
          ]),
        },
        data: barValues,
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