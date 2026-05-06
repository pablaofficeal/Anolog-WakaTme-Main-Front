import { useState } from 'react'
import StartProjectText from './StartProjectText'
import ProjectCard from './ProjectCard'
import ProjectPeriodTabs from './ProjectPeriodTabs'
import { useProjectStatsData } from '../../lib/useProjectStatsData'

function ProjectMainContainers() {
  const {
    changePeriod,
    error,
    isLoading,
    projects,
    selectedPeriod,
  } = useProjectStatsData(true, 'week')
  const [search, setSearch] = useState('')

  const normalizedSearch = search.trim().toLowerCase()
  const filteredProjects = normalizedSearch
    ? projects.filter((project) => {
        const haystack = `${project.projectName} ${project.path}`.toLowerCase()
        return haystack.includes(normalizedSearch)
      })
    : projects

  return (
    <section className="ProjectMainContainers">
      <div className="ProjectMainContainers-inner">
        <div className="projects-toolbar">
          <StartProjectText count={filteredProjects.length} />
          <ProjectPeriodTabs
            selected={selectedPeriod}
            onChange={changePeriod}
          />
        </div>

        <div className="projects-search-row">
          <input
            className="projects-search-input"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects"
            type="search"
            value={search}
          />
        </div>

        {error ? (
          <div className="projects-empty-state">
            <p>{error}</p>
          </div>
        ) : isLoading ? (
          <div className="projects-empty-state">
            <p>Loading projects...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="projects-empty-state">
            <p>No projects found.</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={`${project.id}-${project.projectName}`} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
export default ProjectMainContainers
