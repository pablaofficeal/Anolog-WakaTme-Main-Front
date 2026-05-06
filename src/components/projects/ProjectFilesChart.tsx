import ReactECharts from 'echarts-for-react'
import { formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectFilePoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectFilePoint[]
}

function ProjectFilesChart({ data }: Props) {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6' },
      formatter: (params: any) => {
        const point = Array.isArray(params) ? params[0] : params
        return `${point.name}<br/>${formatStatsTime(point.value)}`
      },
    },
    grid: {
      left: '2%',
      right: '4%',
      bottom: '3%',
      top: '8%',
      containLabel: true,
    },
    xAxis: {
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
    yAxis: {
      type: 'category',
      data: data.map((item) => item.name),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#c7cbd4',
        fontSize: 11,
        width: 180,
        overflow: 'truncate',
      },
    },
    series: [
      {
        type: 'bar',
        barWidth: 14,
        itemStyle: {
          borderRadius: 999,
          color: '#ff8a1f',
        },
        data: data.map((item) => item.value),
      },
    ],
  }

  return (
    <section className="dashboard-card project-files-card">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Top files</h2>
      </div>
      {data.length === 0 ? (
        <div className="projects-empty-state">
          <p>No file breakdown for this project.</p>
        </div>
      ) : (
        <ReactECharts option={option} style={{ height: 320, width: '100%' }} theme="dark" />
      )}
    </section>
  )
}

export default ProjectFilesChart
