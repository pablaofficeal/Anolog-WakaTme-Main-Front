import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import type { NormalizedLanguageStats } from '../../lib/languageStats'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
}

const INNER_COLORS = ['#8b5cf6', '#6366f1', '#a78bfa', '#c4b5fd']

const buildInnerData = (stats: NormalizedLanguageStats) => {
  const top4 = stats.items.slice(0, 4)
  const restValue = stats.items.slice(4).reduce((s, i) => s + i.value, 0)
  const result = top4.map((item) => ({ name: item.label, value: item.value }))
  if (restValue > 0) result.push({ name: 'Other', value: restValue })
  return result
}

const buildOuterData = (stats: NormalizedLanguageStats) =>
  stats.items.map((item) => ({
    name: item.label,
    value: item.value,
    color: item.color,
    percentage: item.percentage,
  }))

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  const val = d.value
  const hours = Math.floor(val / 3600)
  const mins = Math.floor((val % 3600) / 60)
  const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  const pct = d.percentage != null ? d.percentage.toFixed(1) : null

  return (
    <div style={{
      background: 'rgba(14,14,16,0.95)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      padding: '10px 14px',
      fontSize: 13,
      color: '#e1e1e6',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{d.name}</div>
      <div style={{ color: 'rgba(225,225,230,0.6)' }}>
        {pct ? `${pct}%` : ''}{pct ? ' · ' : ''}{timeStr}
      </div>
    </div>
  )
}

function LanguageDonutCard({ error, isLoading, stats }: Props) {
  if (error) {
    return (
      <section className="dashboard-card dashboard-chart-card">
        <div className="dashboard-chart-empty"><p>{error}</p></div>
      </section>
    )
  }

  if (isLoading) {
    return (
      <section className="dashboard-card dashboard-chart-card">
        <div className="language-chart-empty"><p>Reading language distribution...</p></div>
      </section>
    )
  }

  if (!stats || stats.items.length === 0) {
    return (
      <section className="dashboard-card dashboard-chart-card">
        <div className="language-chart-empty"><p>No valid language data returned by the API.</p></div>
      </section>
    )
  }

  const innerData = buildInnerData(stats)
  const outerData = buildOuterData(stats)

  return (
    <section className="dashboard-card dashboard-chart-card">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          {/* Внутренний pie */}
          <Pie
            data={innerData}
            cx="50%"
            cy="50%"
            outerRadius="42%"
            dataKey="value"
            strokeWidth={0}
          >
            {innerData.map((_, index) => (
              <Cell
                key={index}
                fill={INNER_COLORS[index % INNER_COLORS.length]}
                stroke="rgba(14,14,16,0.8)"
                strokeWidth={2}
              />
            ))}
          </Pie>

          {/* Внешнее кольцо */}
          <Pie
            data={outerData}
            cx="50%"
            cy="50%"
            innerRadius="52%"
            outerRadius="75%"
            dataKey="value"
            paddingAngle={1.5}
            strokeWidth={0}
            label={({ cx, cy, midAngle, outerRadius, percent }) => {
              if (percent < 0.04) return null
              const RADIAN = Math.PI / 180
              const r = outerRadius + 18
              const x = cx + r * Math.cos(-midAngle * RADIAN)
              const y = cy + r * Math.sin(-midAngle * RADIAN)
              return (
                <text
                  x={x}
                  y={y}
                  fill="rgba(225,225,230,0.55)"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={10}
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              )
            }}
            labelLine={false}
          >
            {outerData.map((item, index) => (
              <Cell
                key={index}
                fill={item.color}
                stroke="rgba(14,14,16,0.8)"
                strokeWidth={2}
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </section>
  )
}

export default LanguageDonutCard