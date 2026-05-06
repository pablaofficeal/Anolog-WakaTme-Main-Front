import { LineChart } from '@mui/x-charts/LineChart'
import type { ProjectChartPoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectChartPoint[]
}

function ProjectDailyChart({ data }: Props) {
  const xLabels = data.map((item) => item.label)
  const values = data.map((item) => item.value)

  return (
    <section className="project-chart-section">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Time by day</h2>
      </div>
      {data.length === 0 ? (
        <div className="projects-empty-state">
          <p>No daily activity for this project.</p>
        </div>
      ) : (
        <div className="project-mui-chart-shell">
          <LineChart
            height={320}
            margin={{ bottom: 30, left: 48, right: 24, top: 16 }}
            series={[
              {
                color: '#4d9ef7',
                curve: 'natural',
                data: values,
                showMark: false,
              },
            ]}
            hideLegend
            slotProps={{ tooltip: { trigger: 'item' } }}
            sx={{
              '& .MuiAreaElement-root': {
                fill: 'url(#projectDailyGradient)',
              },
              '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': {
                stroke: 'rgba(255,255,255,0.1)',
              },
              '& .MuiChartsAxis-tickLabel': {
                fill: '#8b95a7',
                fontSize: 11,
              },
              '& .MuiChartsGrid-line': {
                stroke: 'rgba(255,255,255,0.06)',
                strokeDasharray: '4 6',
              },
              '& .MuiLineElement-root': {
                strokeWidth: 3,
              },
            }}
            xAxis={[
              {
                data: xLabels.map((_, index) => index),
                scaleType: 'point',
                valueFormatter: (value) => xLabels[Number(value)] ?? '',
              },
            ]}
            yAxis={[
              {
                valueFormatter: (value) => `${Math.floor(Number(value) / 60)}m`,
              },
            ]}
          >
            <defs>
              <linearGradient id="projectDailyGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(77,158,247,0.35)" />
                <stop offset="100%" stopColor="rgba(77,158,247,0.02)" />
              </linearGradient>
            </defs>
          </LineChart>
        </div>
      )}
    </section>
  )
}

export default ProjectDailyChart
