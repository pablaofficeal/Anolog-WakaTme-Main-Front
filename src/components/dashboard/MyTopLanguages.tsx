import { BarChart } from '@mui/x-charts/BarChart';
import PeriodTabs from './PeriodTabs';
import { useLanguageStatsData } from '../../lib/useLanguageStatsData';

function MyTopLanguages() {
  const {
    error,
    isLoading,
    stats,
    period,
    changePeriod,
  } = useLanguageStatsData(true);

  const items = stats?.items?.slice(0, 12) ?? [];

  const labels = items.map((item: any) => item.label);
  const values = items.map((item: any) => item.value);

  return (
    <section className="dashboard-card dashboard-echarts-card">
      <div className="dashboard-echarts-header">
        <h2 className="dashboard-echarts-title">My Top Languages</h2>

        <PeriodTabs
          selected={period}
          onChange={changePeriod}
          periods={[
            { label: 'Day', value: 'day' },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
            { label: 'Year', value: 'year' },
          ]}
          variant="tabs"
        />
      </div>

      <div className="dashboard-chart-container">
        {isLoading ? (
          <div className="dashboard-chart-empty">
            <p>Loading languages...</p>
          </div>
        ) : error ? (
          <div className="dashboard-chart-empty">
            <p>{error}</p>
          </div>
        ) : items.length === 0 ? (
          <div className="dashboard-chart-empty">
            <p>No language data available.</p>
          </div>
        ) : (
          <div className="dashboard-chart-canvas">
            <BarChart
              xAxis={[
                {
                  id: 'languages',
                  data: labels,
                  scaleType: 'band',
                  tickLabelStyle: {
                    angle: -45,
                    textAnchor: 'end',
                    fontSize: 10,
                    fill: '#e1e1e6',
                  },
                },
              ]}
              yAxis={[
                {
                  labelStyle: { fill: '#e1e1e6' },
                  tickLabelStyle: {
                    fill: '#e1e1e6',
                    fontSize: 11,
                  },
                },
              ]}
              series={[
                {
                  data: values,
                  color: '#8b02aa',           // ← фиолетовый как на твоём скрине
                  valueFormatter: (value) => `${(value / 3600).toFixed(1)}h`,
                },
              ]}
              height={240}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default MyTopLanguages;