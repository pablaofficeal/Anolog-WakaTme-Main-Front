import type { ProjectStatsPeriod } from '../../lib/useProjectStatsData'

type Props = {
  path: string
  projectName: string
}

function ProjectDetailHero({
  path,
  projectName,
}: Props) {
  return (
    <section className="project-detail-hero">
      <div className="project-detail-hero-copy">
        <h1 className="project-detail-title">{projectName}</h1>
        <p className="project-detail-path">{path || 'Path not available yet'}</p>
      </div>
    </section>
  )
}

export default ProjectDetailHero
