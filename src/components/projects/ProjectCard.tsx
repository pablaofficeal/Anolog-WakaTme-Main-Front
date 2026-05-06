import { Link } from 'react-router-dom'
import { formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectStatsItem } from '../../lib/useProjectStatsData'

type Props = {
  project: ProjectStatsItem
}

function ProjectCard({ project }: Props) {
  return (
    <Link
      className="project-card"
      to={`/projects/${encodeURIComponent(project.projectName)}`}
    >
      <div className="project-card-meta">
        <span className="project-card-meta-tag">project</span>
        <span className="project-card-meta-tag">share</span>
      </div>
      <div className="project-card-body">
        <h3 className="project-card-title">{project.projectName}</h3>
        <p className="project-card-time">{formatStatsTime(project.value)}</p>
        {project.path ? (
          <p className="project-card-path">{project.path}</p>
        ) : null}
      </div>
    </Link>
  )
}

export default ProjectCard
