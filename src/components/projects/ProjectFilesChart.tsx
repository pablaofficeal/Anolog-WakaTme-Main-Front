import { formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectFilePoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectFilePoint[]
}

type BubbleNode = ProjectFilePoint & {
  color: string
  r: number
  x: number
  y: number
}

const COLORS = [
  '#7fc8f8',
  '#ff7b6b',
  '#fff59a',
  '#86d0c5',
  '#b6b3d8',
  '#ffb85c',
  '#b9e265',
  '#8ad6cf',
  '#d9d9dd',
  '#ffe66d',
  '#b07bbb',
  '#f4b6d2',
]

const truncateLabel = (value: string, max = 18) =>
  value.length > max ? `${value.slice(0, max - 3)}...` : value

const getRadius = (value: number, maxValue: number) => {
  if (maxValue <= 0) return 34
  const ratio = Math.sqrt(value / maxValue)
  return 28 + ratio * 96
}

const overlaps = (candidate: BubbleNode, placed: BubbleNode[]) =>
  placed.some((node) => {
    const dx = candidate.x - node.x
    const dy = candidate.y - node.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < candidate.r + node.r + 6
  })

const packNodes = (items: ProjectFilePoint[]) => {
  const topItems = [...items].sort((left, right) => right.value - left.value).slice(0, 18)
  const maxValue = topItems[0]?.value || 1
  const placed: BubbleNode[] = []

  topItems.forEach((item, index) => {
    const node: BubbleNode = {
      ...item,
      color: COLORS[index % COLORS.length],
      r: getRadius(item.value, maxValue),
      x: 0,
      y: 0,
    }

    if (placed.length === 0) {
      node.x = 0
      node.y = 0
      placed.push(node)
      return
    }

    let angle = 0
    let radius = Math.max(placed[0].r * 0.35, 24)
    let safety = 0

    while (safety < 5000) {
      node.x = Math.cos(angle) * radius
      node.y = Math.sin(angle) * radius

      if (!overlaps(node, placed)) {
        placed.push(node)
        return
      }

      angle += 0.28
      radius += 0.42
      safety += 1
    }

    placed.push(node)
  })

  const minX = Math.min(...placed.map((node) => node.x - node.r))
  const maxX = Math.max(...placed.map((node) => node.x + node.r))
  const minY = Math.min(...placed.map((node) => node.y - node.r))
  const maxY = Math.max(...placed.map((node) => node.y + node.r))

  return {
    height: Math.max(520, Math.ceil(maxY - minY + 48)),
    nodes: placed.map((node) => ({
      ...node,
      x: node.x - minX + 24,
      y: node.y - minY + 24,
    })),
    width: Math.max(920, Math.ceil(maxX - minX + 48)),
  }
}

function ProjectFilesChart({ data }: Props) {
  const packed = packNodes(data)

  return (
    <section className="dashboard-card project-files-panel">
      <div className="project-chart-header">
        <h2 className="dashboard-echarts-title">Files breakdown</h2>
      </div>
      {data.length === 0 ? (
        <div className="projects-empty-state">
          <p>No file breakdown for this project.</p>
        </div>
      ) : (
        <div className="project-bubbles-wrap">
          <svg
            className="project-bubbles-svg"
            viewBox={`0 0 ${packed.width} ${packed.height}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
          >
            {packed.nodes.map((node) => {
              const showFull = node.r >= 78
              const showText = node.r >= 38
              const titleSize = Math.max(8, Math.min(17, node.r * 0.22))
              const subtitleSize = Math.max(7, Math.min(13, node.r * 0.14))

              return (
                <g key={`${node.name}-${node.value}`} transform={`translate(${node.x}, ${node.y})`}>
                  <title>{`${node.name} - ${formatStatsTime(node.value)}`}</title>
                  <circle
                    cx="0"
                    cy="0"
                    r={node.r}
                    fill={node.color}
                    stroke="rgba(255,255,255,0.7)"
                    strokeWidth="2"
                  />
                  {showText ? (
                    <>
                      <text
                        className="project-bubble-title"
                        textAnchor="middle"
                        x="0"
                        y={showFull ? -2 : 0}
                        fontSize={titleSize}
                      >
                        {truncateLabel(node.name, showFull ? 18 : 10)}
                      </text>
                      {showFull ? (
                        <text
                          className="project-bubble-subtitle"
                          textAnchor="middle"
                          x="0"
                          y={titleSize + 10}
                          fontSize={subtitleSize}
                        >
                          {formatStatsTime(node.value)}
                        </text>
                      ) : null}
                    </>
                  ) : null}
                </g>
              )
            })}
          </svg>
        </div>
      )}
    </section>
  )
}

export default ProjectFilesChart
