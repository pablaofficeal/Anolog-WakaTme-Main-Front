import ReactECharts from 'echarts-for-react'
import { formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectFilePoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectFilePoint[]
}

function ProjectFilesChart({ data }: Props) {
  const total = data.reduce((accumulator, item) => accumulator + item.value, 0)

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      textStyle: { color: '#e1e1e6' },
      formatter: (params: any) => {
        const value = Number(params?.value ?? 0)
        const percent = Number(params?.percent ?? 0)
        return `${params?.name}<br/>${formatStatsTime(value)} · ${percent.toFixed(1)}%`
      },
    },
    legend: {
      orient: 'vertical',
      right: 0,
      top: 'center',
      textStyle: {
        color: '#c7cbd4',
        fontSize: 12,
      },
      formatter: (name: string) => {
        const item = data.find((entry) => entry.name === name)
        return item ? `${name}  ${formatStatsTime(item.value)}` : name
      },
    },
    series: [
      {
        type: 'pie',
        radius: ['52%', '74%'],
        center: ['32%', '50%'],
        avoidLabelOverlap: true,
        label: { show: false },
        labelLine: { show: false },
        itemStyle: {
          borderColor: '#0e0e10',
          borderWidth: 2,
        },
        data: data.slice(0, 8).map((item, index) => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: ['#4d9ef7', '#33c15a', '#ff8a1f', '#ff5d73', '#9b7bff', '#17bebb', '#ffd166', '#7bdff2'][index % 8],
          },
        })),
      },
    ],
    graphic: [
      {
        type: 'text',
        left: '24%',
        top: '43%',
        style: {
          text: 'Files',
          fill: '#8d95a3',
          font: '12px sans-serif',
          textAlign: 'center',
        },
      },
      {
        type: 'text',
        left: '19%',
        top: '49%',
        style: {
          text: formatStatsTime(total),
          fill: '#f2f4f8',
          font: '700 18px sans-serif',
          textAlign: 'center',
        },
      },
    ],
  }

  return (
    <section className="dashboard-card project-files-panel">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Files breakdown</h2>
      </div>
      {data.length === 0 ? (
        <div className="projects-empty-state">
          <p>No file breakdown for this project.</p>
        </div>
      ) : (
        <ReactECharts option={option} style={{ height: 360, width: '100%' }} theme="dark" />
      )}
    </section>
  )
}

export default ProjectFilesChart
