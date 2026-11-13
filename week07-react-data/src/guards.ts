import { CATEGORIES } from './types'
import type { Category, Deadline, Project, ProjectStatus } from './types'

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isCategory(value: string): value is Category {
  return CATEGORIES.some((category) => category === value)
}

function isStatus(value: unknown): value is ProjectStatus {
  return value === 'active' || value === 'done'
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }
  const [year = 0, month = 0, day = 0] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  )
}

export function isProject(value: unknown): value is Project {
  if (!isRecord(value)) {
    return false
  }
  return (
    typeof value.id === 'string' &&
    value.id !== '' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    typeof value.category === 'string' &&
    isCategory(value.category) &&
    isStatus(value.status) &&
    typeof value.dueDate === 'string' &&
    isIsoDate(value.dueDate) &&
    typeof value.progress === 'number' &&
    Number.isInteger(value.progress) &&
    value.progress >= 0 &&
    value.progress <= 100
  )
}

export function isDeadline(value: unknown): value is Deadline {
  if (!isRecord(value)) {
    return false
  }
  return (
    typeof value.title === 'string' &&
    typeof value.course === 'string' &&
    typeof value.date === 'string' &&
    isIsoDate(value.date) &&
    typeof value.time === 'string' &&
    /^\d{2}:\d{2}$/.test(value.time)
  )
}

export function isArrayOf<T>(value: unknown, guard: (item: unknown) => item is T): value is T[] {
  return Array.isArray(value) && value.every(guard)
}

export function isProjectList(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(isProject)
}
