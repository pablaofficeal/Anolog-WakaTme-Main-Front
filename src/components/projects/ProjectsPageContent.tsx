import { useState } from 'react'
import StartProjectText from './StartProjectText'
import ProjectCard from './ProjectCard'
import ProjectPeriodTabs from './ProjectPeriodTabs'
import ProjectSortDropdown, { type SortOption } from './ProjectSortDropdown'
import { useProjectStatsData } from '../../lib/useProjectStatsData'

function ProjectsPageContent() {
  const {
    changePeriod,
    error,
    isLoading,
    projects,
    selectedPeriod,
  } = useProjectStatsData(true, 'day')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('time-spent')

  const normalizedSearch = search.trim().toLowerCase()
  const filteredProjects = normalizedSearch
    ? projects.filter((project) => {
        const haystack = `${project.projectName} ${project.path}`.toLowerCase()
        return haystack.includes(normalizedSearch)
      })
    : projects

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'time-spent':
        return b.value - a.value
      case 'name':
        return a.projectName.localeCompare(b.projectName)
      case 'recent':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      default:
        return 0
    }
  })

  return (
    <section className="projects-page-content">
      <div className="projects-page-content-inner">

        <div className="projects-page-controls">
          <input
            className="projects-page-search-input"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects"
            type="search"
            value={search}
          />
          <ProjectSortDropdown selected={sortBy} onChange={setSortBy} />
        </div>
            <div className="projects-page-toolbar">
          <StartProjectText count={filteredProjects.length} />
          <ProjectPeriodTabs selected={selectedPeriod} onChange={changePeriod} />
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
            {sortedProjects.map((project) => (
              <ProjectCard key={`${project.id}-${project.projectName}`} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectsPageContent
