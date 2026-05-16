import { formatStatsTime } from '../../lib/useDashboardStatsData'

type Props = {
  totalTime: number
  lastActivity: string
}

function ProjectSessionStats({ totalTime, lastActivity }: Props) {
  const parseTime = (dateString: string) => {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return '00:00'
    
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  }

  const time = parseTime(lastActivity)

  return (
    <div className="project-session-stats">
      <div className="project-session-stat-item">
        <div className="project-session-stat-label">TOTAL SESSION</div>
        <div className="project-session-stat-value">{formatStatsTime(totalTime)}</div>
      </div>

    </div>
  )
}

export default ProjectSessionStats
