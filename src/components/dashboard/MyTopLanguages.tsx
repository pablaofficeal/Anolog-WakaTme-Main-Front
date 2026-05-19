import { BarChart } from '@mui/x-charts/BarChart'
import type { LanguagePeriod, NormalizedLanguageStats } from '../../lib/languageStats'
import PeriodTabs from './PeriodTabs'
import { useLanguageStatsData } from '../../lib/useLanguageStatsData'

const PERIODS: { label: string; value: LanguagePeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' }
]

function MyTopLanguages() {
  // СВОЙ СОБСТВЕННЫЙ ХУК! У компонента свое отдельное состояние, не связанное с LanguageDonutCard
  const { error, isLoading, stats, period, changePeriod } = useLanguageStatsData(true, 'month') // сразу с другим начальным периодом
  const languageLabels = stats?.items.map(item => item.label) ?? []
  const languageValues = stats?.items.map(item => item.value) ?? []

  return (
    <section className="dashboard-card dashboard-chart-card">
      <div className="dashboard-chart-header">
          <h2 className="dashboard-chart-title">My Top Languages</h2>
          {/* СВОЙ СОБСТВЕННЫЙ PeriodTabs! У него свое состояние, не связанное с LanguageDonutCard */}
          <PeriodTabs<LanguagePeriod>
            selected={period}
            onChange={changePeriod}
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
        <div className="dashboard-chart-canvas dashboard-chart-canvas--bar">
          <svg width="0" height="0">
            <defs>
              <linearGradient id="barGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff4757" />
                <stop offset="100%" stopColor="#ff6b81" />
              </linearGradient>
            </defs>
          </svg>
          <BarChart
            xAxis={[{
              scaleType: 'band',
              data: languageLabels,
              tickLabelStyle: { fontSize: 16, fontWeight: 'bold' },
              categoryGapRatio: 0.01 // Минимальные отступы между столбиками - максимальная толщина
            }]}
            yAxis={[{
              valueFormatter: (value: any) => {
                const numValue = Number(value)
                const hours = Math.floor(numValue / 3600)
                const mins = Math.floor((numValue % 3600) / 60)
                return hours > 0 ? `${hours}h` : `${mins}m`
              },
              tickLabelStyle: { fontSize: 14, fontWeight: 'bold' }
            }]}
            series={[{
              data: languageValues,
              color: 'url(#barGradient)'
            }]}
            height={260}
            margin={{ bottom: 50, left: 20, right: 20, top: 30 }}
            sx={{
              '& .MuiBarElement-root': {
                fill: 'url(#barGradient) !important',
                stroke: 'transparent',
                borderRadius: 4, // Острые углы - грубее
                minHeight: '100% !important',
                width: '99.5% !important', // Максимальная ширина столбиков
                boxShadow: '0 8px 24px rgba(255, 71, 87, 0.7)'
              },
              '& .MuiChartsAxis-tickLabel': {
                fill: '#ffffff !important'
              },
              '& .MuiChartsTooltip-root': {
                background: 'rgba(20, 20, 22, 0.95) !important',
                border: '1px solid rgba(255, 255, 255, 0.08) !important',
                borderRadius: '8px !important',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5) !important'
              },
              '& .MuiChartsTooltip-paper': {
                background: 'transparent !important',
                backgroundImage: 'none !important'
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
              }
            }}
            slotProps={{
              tooltip: {
                trigger: 'item'
              }
            }}
          />
        </div>
      )}
    </section>
  )
}

export default MyTopLanguages;