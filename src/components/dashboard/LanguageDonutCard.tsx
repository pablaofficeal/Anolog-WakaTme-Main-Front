import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { LanguagePeriod, NormalizedLanguageStats } from '../../lib/languageStats'
import PeriodTabs from './PeriodTabs'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
  period: LanguagePeriod
  onChangePeriod: (period: LanguagePeriod) => void
}

const RADIAN = Math.PI / 180

const renderCustomLabel = ({ cx, cy, midAngle, outerRadius, label, percentage }: any) => {
  if (percentage < 4) return null

  const lineStartR = outerRadius + 4
  const lineEndR = outerRadius + 18
  const labelR = outerRadius + 30

  const x1 = cx + lineStartR * Math.cos(-midAngle * RADIAN)
  const y1 = cy + lineStartR * Math.sin(-midAngle * RADIAN)
  const x2 = cx + lineEndR * Math.cos(-midAngle * RADIAN)
  const y2 = cy + lineEndR * Math.sin(-midAngle * RADIAN)
  const lx = cx + labelR * Math.cos(-midAngle * RADIAN)
  const ly = cy + labelR * Math.sin(-midAngle * RADIAN)
  const anchor = lx > cx ? 'start' : 'end'

  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(225,225,230,0.25)" strokeWidth={1.5} />
      <text x={lx} y={ly - 6} textAnchor={anchor} fill="rgba(225,225,230,0.85)" fontSize={11}>
        {label}
      </text>
      <text x={lx} y={ly + 7} textAnchor={anchor} fill="rgba(225,225,230,0.45)" fontSize={10}>
        {percentage.toFixed(1)}%
      </text>
    </g>
  )
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  const val = d.value
  const hours = Math.floor(val / 3600)
  const mins = Math.floor((val % 3600) / 60)
  const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`

  return (
    <div
      style={{
        background: 'rgba(14,14,16,0.95)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 10,
        padding: '10px 14px',
        fontSize: 13,
        color: '#e1e1e6',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: d.color,
            display: 'inline-block',
          }}
        />
        <span style={{ fontWeight: 700 }}>{d.label}</span>
      </div>
      <div style={{ color: 'rgba(225,225,230,0.6)', paddingLeft: 18 }}>
        {d.percentage.toFixed(1)}% · {timeStr}
      </div>
    </div>
  )
}

const PERIODS: { label: string; value: LanguagePeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

function LanguageDonutCard({ error, isLoading, stats, period, onChangePeriod }: Props) {
  const chartData =
    stats?.items.map((item) => ({
      id: item.label,
      label: item.label,
      value: item.value,
      percentage: item.percentage,
      color: item.color,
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
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius="58%"
              dataKey="value"
              paddingAngle={0.5}
              startAngle={90}
              endAngle={-270}
              isAnimationActive
              animationBegin={0}
              animationDuration={900}
              animationEasing="ease-out"
              labelLine={false}
              label={renderCustomLabel}
              stroke="rgba(14,14,16,0.8)"
              strokeWidth={2}
            >
              {chartData.map((item, index) => (
                <Cell key={index} fill={item.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default LanguageDonutCard
