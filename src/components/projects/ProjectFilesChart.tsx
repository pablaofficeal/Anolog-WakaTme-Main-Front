import { formatStatsNumber, formatStatsTime } from '../../lib/useDashboardStatsData'
import type { ProjectFilePoint } from '../../lib/useProjectDetailData'

type Props = {
  data: ProjectFilePoint[]
}

function ProjectFilesChart({ data }: Props) {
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
        <div className="project-files-table">
          <div className="project-files-table-head">
            <span>File</span>
            <span>Time</span>
            <span>Lines</span>
          </div>
          <div className="project-files-table-body">
            {data.map((item) => (
              <article className="project-file-row" key={item.name}>
                <div className="project-file-main">
                  <div className="project-file-copy">
                    <h3 className="project-file-name">{item.name}</h3>
                    <div className="project-file-bar">
                      <span
                        className="project-file-bar-fill"
                        style={{
                          width: `${Math.max(8, (item.value / (data[0]?.value || 1)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="project-file-time">{formatStatsTime(item.value)}</div>
                <div className="project-file-lines">{formatStatsNumber(item.lines)}</div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default ProjectFilesChart
