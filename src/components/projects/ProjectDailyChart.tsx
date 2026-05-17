import { LineChart } from '@mui/x-charts/LineChart'
import type { ProjectChartPoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectChartPoint[]
}

function ProjectDailyChart({ data }: Props) {
  const xLabels = data.map((item) => item.label)
  const values = data.map((item) => item.value)

  return (
    <section className="dashboard-card dashboard-echarts-card project-chart-section">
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
                area: true,
              },
            ]}
            hideLegend
            grid={{ vertical: true, horizontal: true }}
            slotProps={{ tooltip: { trigger: 'axis' } }}
            sx={{
              '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': {
                stroke: '#fff',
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
                fill: '#fff',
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
              <linearGradient id="projectDailyGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgb(255, 255, 255)" />
                <stop offset="100%" stopColor="rgb(255, 255, 255)" />
              </linearGradient>
            </defs>
          </LineChart>
        </div>
      )}
    </section>
  )
}

export default ProjectDailyChart