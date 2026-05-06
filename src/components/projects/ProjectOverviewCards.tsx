import { formatStatsNumber, formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectDetailSummary } from '../../lib/useProjectDetailData'

type Props = {
  summary: ProjectDetailSummary
}

function ProjectOverviewCards({ summary }: Props) {
  return (
    <section className="project-overview-grid">
      <article className="project-overview-card">
        <span className="project-overview-label">Tracked time</span>
        <strong className="project-overview-value">{formatStatsTime(summary.totalTime)}</strong>
      </article>
      <article className="project-overview-card">
        <span className="project-overview-label">Files touched</span>
        <strong className="project-overview-value">{formatStatsNumber(summary.filesCount)}</strong>
      </article>
      <article className="project-overview-card">
        <span className="project-overview-label">Active days</span>
        <strong className="project-overview-value">{formatStatsNumber(summary.activeDays)}</strong>
      </article>
      <article className="project-overview-card">
        <span className="project-overview-label">Lines changed</span>
        <strong className="project-overview-value">{formatStatsNumber(summary.totalLines)}</strong>
      </article>
    </section>
  )
}

export default ProjectOverviewCards
