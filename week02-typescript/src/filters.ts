import type { Project, ProjectFilter } from './types'

export function isProjectFilter(value: string | undefined): value is ProjectFilter {
  return value === 'all' || value === 'active' || value === 'done'
}

/** Filtrēšana notiek datos, nevis slēpjot HTML elementus. */
export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
  if (filter === 'all') {
    return projects
  }
  return projects.filter((project) => project.status === filter)
}
