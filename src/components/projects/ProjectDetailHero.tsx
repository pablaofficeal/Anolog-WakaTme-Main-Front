import ProjectPeriodTabs from './ProjectPeriodTabs'
import type { ProjectStatsPeriod } from '../../lib/useProjectStatsData'

type Props = {
  onChangePeriod: (period: ProjectStatsPeriod) => void
  path: string
  projectName: string
  selectedPeriod: ProjectStatsPeriod
}

function ProjectDetailHero({
  onChangePeriod,
  path,
  projectName,
  selectedPeriod,
}: Props) {
  return (
    <section className="project-detail-hero">
      <div className="project-detail-hero-copy">
        <p className="project-detail-kicker">Project analytics</p>
        <h1 className="project-detail-title">{projectName}</h1>
        <p className="project-detail-path">{path || 'Path not available yet'}</p>
      </div>
      <ProjectPeriodTabs
        selected={selectedPeriod}
        onChange={onChangePeriod}
      />
    </section>
  )
}

export default ProjectDetailHero
