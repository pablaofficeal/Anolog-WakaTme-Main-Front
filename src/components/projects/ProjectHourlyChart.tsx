import { LineChart } from '@mui/x-charts/LineChart'
import type { ProjectChartPoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectChartPoint[]
}

function ProjectHourlyChart({ data }: Props) {
  const xLabels = data.map((item) => item.label)
  const values = data.map((item) => item.value)

  return (
    <section className="dashboard-card dashboard-echarts-card project-chart-section">
      {data.every((item) => item.value === 0) ? (
        <div className="projects-empty-state">
          <p>No hourly activity for this project.</p>
        </div>
      ) : (
        <div className="project-mui-chart-shell">
          <LineChart
            height={320}
            margin={{ bottom: 30, left: 48, right: 24, top: 16 }}
            series={[
              {
                color: '#f6c344',
                curve: 'natural',
                data: values,
                showMark: false,
                area: true,
              },
            ]}
            hideLegend
            grid={{ vertical: true, horizontal: true }}
            slotProps={{ tooltip: { trigger: 'axis' } }}
            sx={{
              '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': {
                stroke: '#fff',
                color: '#ffffff',
              },
              '& .MuiChartsAxis-tickLabel': {
                fill: '#ffffff',
                fontSize: 11,
                color: '#ffffff',
              },
              '& .MuiChartsGrid-line': {
                stroke: '#fff',
                strokeDasharray: '4 6',
                color: '#ffffff',
              },
              '& .MuiLineElement-root': {
                strokeWidth: 2,
                color: '#ffffff',
              },
              '& .MuiAreaElement-root': {
                fill: '#ffffff',
                color: '#ffffff',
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
              <linearGradient id="projectHourGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(246,195,68,0.35)" />
                <stop offset="100%" stopColor="rgba(246,195,68,0.02)" />
              </linearGradient>
            </defs>
          </LineChart>
        </div>
      )}
    </section>
  )
}

export default ProjectHourlyChart