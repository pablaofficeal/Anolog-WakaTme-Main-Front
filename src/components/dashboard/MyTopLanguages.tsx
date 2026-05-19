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
    <div className="dashboard-top-languages">
      <div className="dashboard-card-header">
        <h2 className="dashboard-top-languages-title">Top Languages</h2>
        <p className="dashboard-top-languages-description">
          Your most used programming languages.
        </p>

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
          <div className="dashboard-chart-loading">Loading languages...</div>
        ) : error ? (
          <div className="dashboard-chart-error">{error}</div>
        ) : (
          <BarChart
            xAxis={[
              {
                id: 'languages',
                data: labels,
                scaleType: 'band',
                tickLabelStyle: {
                  angle: -45,
                  textAnchor: 'end',
                  fontSize: 12,
                },
              },
            ]}
            yAxis={[
              {
                label: 'Hours',
              },
            ]}
            series={[
              {
                data: values,
                color: '#4d9ef7',
                valueFormatter: (value) => `${(value / 3600).toFixed(1)}h`,
              },
            ]}
            height={340}
            margin={{ top: 20, right: 30, bottom: 85, left: 65 }}
            sx={{
              '& .MuiBarElement-root': {
                rx: 4,
              },
            }}
          />
        )}
      </div>
    </div>
  );
}

export default MyTopLanguages;