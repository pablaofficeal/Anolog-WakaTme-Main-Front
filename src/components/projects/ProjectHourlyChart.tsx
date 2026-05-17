import Box from '@mui/material/Box';
import { BarPlot } from '@mui/x-charts/BarChart';
import { LineHighlightPlot, LinePlot, AreaPlot } from '@mui/x-charts/LineChart';
import { ChartsContainer } from '@mui/x-charts/ChartsContainer';
import { AllSeriesType } from '@mui/x-charts/models';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import { ChartsTooltip } from '@mui/x-charts/ChartsTooltip';
import { ChartsAxisHighlight } from '@mui/x-charts/ChartsAxisHighlight';
import type { ProjectChartPoint } from '../../lib/useProjectDetailData';

type Props = {
  data: ProjectChartPoint[];
};

function ProjectHourlyChart({ data }: Props) {
  const values = data.map((item) => item.value);
  const xIndexes = data.map((_, index) => index); 

  const series = [
    {
      type: 'bar',
      yAxisId: 'activity',
      label: 'Activity (bars)',
      data: values,
    },
    {
      type: 'line',
      yAxisId: 'activity',
      label: 'Activity (line)',
      color: '#f6c344', 
      curve: 'natural',
      data: values,
      showMark: false, // Отключаем стандартные метки, чтобы они не торчали белыми квадратами
      area: true, 
    },
  ] as AllSeriesType[];

  if (data.every((item) => item.value === 0)) {
    return (
      <section className="dashboard-card dashboard-echarts-card project-chart-section">
        <div className="projects-empty-state">
          <p>No hourly activity for this project.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="dashboard-card dashboard-echarts-card project-chart-section">
      <div className="project-mui-chart-shell">
        <Box sx={{ width: '100%', height: 320 }}>
          <ChartsContainer
            series={series}
            margin={{ bottom: 40, left: 55, right: 24, top: 16 }}
            xAxis={[
              {
                id: 'hours',
                data: xIndexes,
                scaleType: 'band',
                valueFormatter: (indexValue) => data[Number(indexValue)]?.label ?? '',
              },
            ]}
            yAxis={[
              {
                id: 'activity',
                scaleType: 'linear',
                position: 'left',
                valueFormatter: (value) => `${Math.floor(Number(value))}m`,
              },
            ]}
            /* ЖЕСТКИЙ ПЕРЕБИВ ЦВЕТА ЧЕРЕЗ SX */
            sx={{
              // Находим все прямоугольники баров внутри SVG и заливаем их белым с прозрачностью 15%
              '& .MuiBarElement-root': {
                fill: 'rgb(255, 255, 255) !important',
                stroke: 'transparent !important',
              },
              // Стили текста для осей, чтобы они тоже были аккуратными и светлыми
              '& .MuiChartsAxis-tickLabel': {
                fill: '#ffffff !important',
              }
            }}
          >
            <defs>
              <linearGradient id="projectHourGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(246,195,68,0.35)" />
                <stop offset="100%" stopColor="rgba(246,195,68,0.02)" />
              </linearGradient>
            </defs>

            <ChartsAxisHighlight x="band" />
            
            <BarPlot />
            <AreaPlot /> 
            <LinePlot />
            <LineHighlightPlot />

            <ChartsXAxis
              axisId="hours"
              tickLabelStyle={{ fontSize: 10 }}
              tickInterval={(value, index) => index % 2 === 0}
            />

            <ChartsYAxis
              axisId="activity"
              tickLabelStyle={{ fontSize: 10 }}
            />

            <ChartsTooltip trigger="axis" />
          </ChartsContainer>
        </Box>
      </div>
    </section>
  );
}

export default ProjectHourlyChart;