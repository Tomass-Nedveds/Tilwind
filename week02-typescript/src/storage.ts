import { initialProjects } from './data'
import { CATEGORIES } from './types'
import type { Project, ProjectStatus } from './types'
import { isIsoDate } from './validation'

const STORAGE_KEY = 'campusflow.projects'

function isStatus(value: unknown): value is ProjectStatus {
  return value === 'active' || value === 'done'
}
export function isProject(value: unknown): value is Project {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const v = value as Record<string, unknown>

  return (
    typeof v.id === 'string' &&
    v.id !== '' &&
    typeof v.title === 'string' &&
    typeof v.description === 'string' &&
    typeof v.category === 'string' &&
    (CATEGORIES as readonly string[]).includes(v.category) &&
    isStatus(v.status) &&
    typeof v.dueDate === 'string' &&
    isIsoDate(v.dueDate) &&
    typeof v.progress === 'number' &&
    Number.isInteger(v.progress) &&
    v.progress >= 0 &&
    v.progress <= 100
  )
}

function isProjectArray(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(isProject)
}

export function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      return [...initialProjects]
    }
    const parsed: unknown = JSON.parse(raw)
    if (isProjectArray(parsed)) {
      return parsed
    }
    console.warn('Saved projects have an unexpected shape; using defaults.')
  } catch (error) {
    console.warn('Could not read saved projects; using defaults.', error)
  }
  return [...initialProjects]
}

export function saveProjects(projects: Project[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
  } catch (error) {
    console.warn('Could not save projects.', error)
  }
}
