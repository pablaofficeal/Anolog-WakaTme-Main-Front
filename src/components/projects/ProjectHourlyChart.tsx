import ReactECharts from 'echarts-for-react'
import type { ProjectChartPoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectChartPoint[]
}

function ProjectHourlyChart({ data }: Props) {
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
        type: 'bar',
        barWidth: '58%',
        itemStyle: {
          borderRadius: [8, 8, 0, 0],
          color: '#33c15a',
        },
        data: data.map((item) => item.value),
      },
    ],
  }

  return (
    <section className="dashboard-card project-chart-card">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Time by hour</h2>
      </div>
      {data.every((item) => item.value === 0) ? (
        <div className="projects-empty-state">
          <p>No hourly activity for this project.</p>
        </div>
      ) : (
        <ReactECharts option={option} style={{ height: 280, width: '100%' }} theme="dark" />
      )}
    </section>
  )
}

export default ProjectHourlyChart
