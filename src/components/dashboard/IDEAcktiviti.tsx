import { PieChart } from '@mui/x-charts/PieChart'
import type { LanguagePeriod } from '../../lib/languageStats'
import type { NormalizedIDEStats } from '../../lib/ideStats'
import PeriodTabs from './PeriodTabs'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedIDEStats | null
  period: LanguagePeriod
  onChangePeriod: (period: LanguagePeriod) => void
}

const PERIODS: { label: string; value: LanguagePeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' }
]

function IDEAcktiviti({ error, isLoading, stats, period, onChangePeriod }: Props) {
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
        <h2 className="dashboard-chart-title">Top IDEs</h2>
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
          <p>Reading IDE distribution...</p>
        </div>
      ) : !stats || stats.items.length === 0 ? (
        <div className="language-chart-empty dashboard-chart-empty--inline">
          <p>No IDE data for this period.</p>
        </div>
      ) : (
        <div className="dashboard-chart-canvas dashboard-chart-canvas--pie" style={{ display: 'flex', justifyContent: 'center' }}>
          <PieChart
            series={[
              {
                data: chartData.map(item => ({
                  ...item,
                  label: `${item.label}: ${item.percentage}%`
                })),
                startAngle: 0,
                endAngle: 360,
                innerRadius: '40%',
                outerRadius: '85%',
                paddingAngle: 3,
                cx: '50%',
                cy: '50%',
                arcLabel: 'label',
                arcLabelMinAngle: 15,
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
            }}
            sx={{
                '& .MuiPieChart-seriesLabels': {
                  color: '#ffffffff !important',
                  fontSize: '11px !important',
                  fontWeight: 500,
                },
                '& .MuiChartsTooltip-root': {
                  background: 'rgba(20, 20, 22, 0.95) !important',
                  border: '1px solid rgba(255, 255, 255, 0.08) !important',
                  borderRadius: '8px !important',
                  boxShadow: '0 4px 20px rgba(139, 139, 139, 0.5) !important'
                },
                '& .MuiChartsTooltip-paper': {
                  background: 'transparent !important',
                  backgroundImage: 'none !important'
                },
                '& .MuiChartsTooltip-mark, & .MuiChartsTooltip-cell mark, & mark': {
                  display: 'none !important'
                },
                '& .MuiChartsLegend-root, .MuiChartsLegend-vertical': {
                  display: 'none !important',
                  visibility: 'hidden !important',
                  opacity: '0 !important',
                  height: '0 !important',
                  width: '0 !important',
                  overflow: 'hidden !important'
                },
                '& .MuiChartsTooltip-label': {
                  color: '#ffffff !important',
                  fontWeight: 600,
                  fontSize: '13px !important'
                },
                '& .MuiChartsTooltip-cell': {
                  color: 'rgba(225, 225, 230, 0.7) !important',
                  fontSize: '12px !important',
                  padding: '4px 0 0 0 !important'
                },
                '& .MuiChartsTooltip-row': {
                  display: 'flex !important',
                  flexDirection: 'column !important',
                  alignItems: 'flex-start !important'
                }
            }}
          />
        </div>
      )}
    </section>
  )
}

export default IDEAcktiviti