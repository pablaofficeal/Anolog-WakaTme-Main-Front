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
      <h2 className="dashboard-top-languages-title">Top Languages</h2>
      <p className="dashboard-top-languages-description">
        Your most used programming languages.
      </p>

      <div className="dashboard-top-languages-list">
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

        <div className="dashboard-chart-container" style={{ height: 380, marginTop: '16px' }}>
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
                    fontSize: 11,
                  },
                },
              ]}
              yAxis={[{ label: 'Hours' }]}
              series={[
                {
                  data: values,
                  color: '#4d9ef7',
                  valueFormatter: (value) => `${(value / 3600).toFixed(1)}h`,
                },
              ]}
              height={340}
              margin={{ top: 10, right: 20, bottom: 95, left: 60 }}
              sx={{
                '& .MuiBarElement-root': { rx: 4 },
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default MyTopLanguages;