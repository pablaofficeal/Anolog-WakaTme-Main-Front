import ReactECharts from 'echarts-for-react'
import type { ProjectChartPoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectChartPoint[]
}

function ProjectDailyChart({ data }: Props) {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6' },
    },
    grid: {
      left: '2%',
      right: '2%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: data.map((item) => item.label),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#6b7280', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#6b7280',
        fontSize: 11,
        formatter: (value: number) => `${Math.floor(value / 60)}m`,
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
        type: 'line',
        smooth: 0.45,
        symbol: 'circle',
        symbolSize: 7,
        lineStyle: {
          color: '#4d9ef7',
          width: 3,
        },
        itemStyle: {
          color: '#4d9ef7',
          borderColor: '#0e0e10',
          borderWidth: 2,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(77,158,247,0.35)' },
              { offset: 1, color: 'rgba(77,158,247,0.02)' },
            ],
          },
        },
        data: data.map((item) => item.value),
      },
    ],
  }

  return (
    <section className="dashboard-card project-chart-card">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Time by day</h2>
      </div>
      {data.length === 0 ? (
        <div className="projects-empty-state">
          <p>No daily activity for this project.</p>
        </div>
      ) : (
        <ReactECharts option={option} style={{ height: 280, width: '100%' }} theme="dark" />
      )}
    </section>
  )
}

export default ProjectDailyChart
