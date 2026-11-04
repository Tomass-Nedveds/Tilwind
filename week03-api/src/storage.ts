import { isArrayOf, isProject } from './guards'
import type { Project } from './types'

const STORAGE_KEY = 'campusflow.week03.localProjects'

export function loadLocalProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      return []
    }
    const parsed: unknown = JSON.parse(raw)
    if (isArrayOf(parsed, isProject)) {
      return parsed
    }
    console.warn('Saved projects have an unexpected shape; ignoring them.')
  } catch (error) {
    console.warn('Could not read saved projects; ignoring them.', error)
  }
  return []
}

export function saveLocalProjects(projects: Project[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
  } catch (error) {
    console.warn('Could not save projects.', error)
  }
}
