import ReactECharts from 'echarts-for-react'
import type { NormalizedLanguageStats } from '../../lib/languageStats'

type Props = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
}

function LanguageDonutCard({ error, isLoading, stats }: Props) {
  const seriesData =
    stats?.items.map((item) => ({
      name: item.label,
      value: item.value,
      itemStyle: { color: item.color },
    })) ?? []

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(14,14,16,0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
      textStyle: { color: '#e1e1e6', fontSize: 13 },
      formatter: (params: any) => {
        const val = params.value
        const hours = Math.floor(val / 3600)
        const mins = Math.floor((val % 3600) / 60)
        const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
        return `
          <div style="display:flex;align-items:center;gap:8px">
            <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${params.color}"></span>
            <span style="font-weight:700">${params.name}</span>
          </div>
          <div style="margin-top:4px;padding-left:18px;color:rgba(225,225,230,0.7)">
            ${params.percent?.toFixed(1)}% &nbsp;·&nbsp; ${timeStr}
          </div>
        `
      },
    },
    series: [
      {
        name: 'Languages',
        type: 'pie',
        radius: ['52%', '78%'],
        center: ['38%', '50%'],
        avoidLabelOverlap: true,
        padAngle: 2,
        itemStyle: {
          borderRadius: 6,
          borderColor: 'rgba(14,14,16,0.9)',
          borderWidth: 3,
        },
        label: { show: false },
        labelLine: { show: false },
        emphasis: {
          scale: true,
          scaleSize: 6,
          itemStyle: {
            shadowBlur: 20,
            shadowColor: 'rgba(0,0,0,0.4)',
          },
        },
        data: seriesData,
      },
    ],
  }

  // центральный текст — активный элемент при hover через ref не нужен,
  // делаем через graphic: показываем топ язык
  const topItem = stats?.items[0] ?? null

  const optionWithGraphic = {
    ...option,
    graphic: topItem
      ? [
        {
          type: 'group',
          left: '38%',
          top: 'middle',
          bounding: 'raw',
          children: [
            {
              type: 'text',
              style: {
                text: `${topItem.percentage.toFixed(0)}%`,
                textAlign: 'center',
                fill: '#ffffff',
                fontSize: 28,
                fontWeight: '700',
                fontFamily: 'Archivo Black, sans-serif',
                x: 0,
                y: -18,
              },
            },
            {
              type: 'text',
              style: {
                text: topItem.label,
                textAlign: 'center',
                fill: 'rgba(225,225,230,0.6)',
                fontSize: 12,
                fontWeight: '500',
                x: 0,
                y: 16,
              },
            },
          ],
        },
      ]
      : [],
  }

  return (
    <section className="dashboard-card dashboard-chart-card">
      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="language-chart-empty">
          <p>Reading language distribution...</p>
        </div>
      ) : !stats || stats.items.length === 0 ? (
        <div className="language-chart-empty">
          <p>No valid language data returned by the API.</p>
        </div>
      ) : (
        <ReactECharts
          option={optionWithGraphic}
          style={{ height: 280, width: '100%' }}
          theme="dark"
          opts={{ renderer: 'svg' }}
        />
      )}
    </section>
  )
}

export default LanguageDonutCard