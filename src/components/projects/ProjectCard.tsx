import { Link } from 'react-router-dom'
import { formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectStatsItem } from '../../lib/useProjectStatsData'

type Props = {
  project: ProjectStatsItem
}

const getDisplayProjectName = (project: ProjectStatsItem) => {
  const rawName = project.projectName.trim()

  if (!rawName) {
    const segments = project.path.split('/').filter(Boolean)
    return segments[segments.length - 1] || 'Untitled project'
  }

  if (rawName.includes('/')) {
    const segments = rawName.split('/').filter(Boolean)
    return segments[segments.length - 1] || rawName
  }

  return rawName.length > 48 ? `${rawName.slice(0, 45)}...` : rawName
}

const getDisplayPath = (path: string) => {
  if (!path) return ''

  const segments = path.split('/').filter(Boolean)
  if (segments.length <= 3) {
    return path
  }

  return `.../${segments.slice(-3).join('/')}`
}

function ProjectCard({ project }: Props) {
  const displayName = getDisplayProjectName(project)
  const displayPath = getDisplayPath(project.path)

  return (
    <Link
      className="project-card"
      to={`/projects/${encodeURIComponent(project.projectName)}`}
      title={`${project.projectName}\n${project.path}`}
    >
      <div className="project-card-meta">
        <span className="project-card-meta-tag">project</span>
        <span className="project-card-meta-tag">share</span>
      </div>
      <div className="project-card-body">
        <h3 className="project-card-title">{displayName}</h3>
        <p className="project-card-time">{formatStatsTime(project.value)}</p>
        {displayPath ? (
          <p className="project-card-path">{displayPath}</p>
        ) : null}
      </div>
    </Link>
  )
}

export default ProjectCard
