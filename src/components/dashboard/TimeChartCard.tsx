import ReactECharts from 'echarts-for-react'
import type { TimeDataItem } from '../../lib/useTimeData'

type Props = {
  data: TimeDataItem[]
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

function TimeChartCard({ data, error, isLoading, selectedPeriod, onChangePeriod }: Props) {
  const xAxisData = data.map((item) => `${item.hour}:00`)
  const seriesData = data.map((item) => item.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(14,14,16,0.92)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6' },
      formatter: (params: any) => {
        const p = Array.isArray(params) ? params[0] : params
        return `${p.name}<br/>Activity: ${p.value}m`
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xAxisData,
      axisLine: { lineStyle: { color: '#6b7280' } },
      axisLabel: { color: '#9ca3af', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      boundaryGap: [0, '30%'],
      axisLine: { lineStyle: { color: '#6b7280' } },
      axisLabel: {
        color: '#9ca3af',
        fontSize: 11,
        formatter: (v: number) => `${v}m`,
      },
      splitLine: {
        lineStyle: { color: 'rgba(255,255,255,0.06)', type: 'dashed' },
      },
    },
    series: [
      {
        name: 'Activity',
        type: 'line',
        smooth: 0.6,
        symbol: 'none',
        lineStyle: { color: '#5470C6', width: 3 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(84,112,198,0.6)' },
              { offset: 1, color: 'rgba(84,112,198,0.05)' },
            ],
          },
        },
        data: seriesData,
      },
    ],
  }

  return (
    <section className="dashboard-card dashboard-echarts-card">
      <div className="dashboard-echarts-header">
        <h2 className="dashboard-echarts-title">Activity by hour</h2>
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
          <p>Loading time data...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="dashboard-chart-empty">
          <p>No time data available.</p>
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

export default TimeChartCard