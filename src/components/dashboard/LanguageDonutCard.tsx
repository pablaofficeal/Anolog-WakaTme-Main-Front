import { ResponsivePie } from '@nivo/pie'
import type { NormalizedLanguageStats } from '../../lib/languageStats'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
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

  const data = stats.items.map((item) => ({
    id: item.label,
    label: item.label,
    value: item.value,
    percentage: item.percentage,
    color: item.color,
  }))

  return (
    <section className="dashboard-card dashboard-chart-card">
      <div style={{ height: 320 }}>
        <ResponsivePie
          data={data}
          colors={{ datum: 'data.color' }}
          margin={{ top: 40, right: 100, bottom: 40, left: 100 }}
          innerRadius={0}
          padAngle={0.5}
          cornerRadius={2}
          activeOuterRadiusOffset={8}
          borderWidth={2}
          borderColor="rgba(14,14,16,0.8)"
          enableArcLinkLabels={true}
          arcLinkLabel={(d) => `${d.label}`}
          arcLinkLabelsSkipAngle={8}
          arcLinkLabelsTextColor="rgba(225,225,230,0.7)"
          arcLinkLabelsThickness={1.5}
          arcLinkLabelsColor={{ from: 'color' }}
          arcLinkLabelsDiagonalLength={12}
          arcLinkLabelsStraightLength={16}
          arcLinkLabelsTextOffset={4}
          enableArcLabels={true}
          arcLabel={(d) => {
            const pct = (d as any).data.percentage
            return pct >= 5 ? `${pct.toFixed(0)}%` : ''
          }}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor="#ffffff"
          tooltip={({ datum }) => {
            const val = datum.data.value as number
            const hours = Math.floor(val / 3600)
            const mins = Math.floor((val % 3600) / 60)
            const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
            const pct = (datum.data as any).percentage?.toFixed(1)
            return (
              <div style={{
                background: 'rgba(14,14,16,0.95)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10,
                padding: '10px 14px',
                fontSize: 13,
                color: '#e1e1e6',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: datum.color, display: 'inline-block',
                  }} />
                  <span style={{ fontWeight: 700 }}>{datum.label}</span>
                </div>
                <div style={{ color: 'rgba(225,225,230,0.6)', paddingLeft: 18 }}>
                  {pct}% · {timeStr}
                </div>
              </div>
            )
          }}
          theme={{
            background: 'transparent',
            text: { fill: 'rgba(225,225,230,0.7)', fontSize: 11 },
            tooltip: { container: { background: 'transparent', boxShadow: 'none' } },
          }}
        />
      </div>
    </section>
  )
}

export default LanguageDonutCard