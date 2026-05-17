import { PieChart } from '@mui/x-charts/PieChart'
import type { LanguagePeriod, NormalizedLanguageStats } from '../../lib/languageStats'
import PeriodTabs from './PeriodTabs'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
  period: LanguagePeriod
  onChangePeriod: (period: LanguagePeriod) => void
}

const PERIODS: { label: string; value: LanguagePeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' }
]

function LanguageDonutCard({ error, isLoading, stats, period, onChangePeriod }: Props) {
  const chartData =
    stats?.items.map((item, index) => ({
      id: index,
      value: item.value,
      label: item.label,
      color: item.color,
      percentage: item.percentage
    })) ?? []

  return (
    <section className="dashboard-card dashboard-chart-card">
      <div className="dashboard-chart-header">
        <h2 className="dashboard-chart-title">Top Languages</h2>
        <PeriodTabs<LanguagePeriod>
          selected={period}
          onChange={onChangePeriod}
          periods={PERIODS}
          variant="arrows"
        />
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="language-chart-empty dashboard-chart-empty--inline">
          <p>Reading language distribution...</p>
        </div>
      ) : !stats || stats.items.length === 0 ? (
        <div className="language-chart-empty dashboard-chart-empty--inline">
          <p>No data for this period.</p>
        </div>
      ) : (
        <div className="dashboard-chart-canvas dashboard-chart-canvas--pie">
          <PieChart
            series={[
              {
                data: chartData,
                startAngle: -90,
                endAngle: 90,
                innerRadius: '50%',
                outerRadius: '80%',
                paddingAngle: 1,
                cx: '50%',
                cy: '50%',
                valueFormatter: (item) => {
                  const val = item.value
                  const hours = Math.floor(val / 3600)
                  const mins = Math.floor((val % 3600) / 60)
                  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
                }
              }
            ]}
            height={260}
            slotProps={{
              legend: {
                hidden: true
              }
            }}
            sx={{
              '& .MuiChartsTooltip-root': {
                background: 'rgba(14,14,16,0.95) !important',
                border: '1px solid rgba(255,255,255,0.08) !important',
                borderRadius: '10px !important'
              },
              '& .MuiChartsTooltip-mark': {
                display: 'none !important'
              },
              '& .MuiChartsTooltip-label': {
                color: '#ffffff !important'
              },
              '& .MuiChartsTooltip-cell': {
                color: 'rgba(225,225,230,0.6) !important',
                padding: '0 !important'
              },
              '& .MuiChartsLegend-root': {
                display: 'none !important'
              }
            }}
          />
        </div>
      )}
    </section>
  )
}

export default LanguageDonutCard