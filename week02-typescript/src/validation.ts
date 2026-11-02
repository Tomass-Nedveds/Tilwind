import { CATEGORIES } from './types'
import type { Category, Project } from './types'

export const FORM_FIELDS = ['title', 'description', 'category', 'dueDate', 'progress'] as const
export type FormField = (typeof FORM_FIELDS)[number]

export type ProjectFormInput = Record<FormField, string>

export type FormErrors = Partial<Record<FormField, string>>

export type NewProject = Omit<Project, 'id'>

export type ValidationResult =
  | { ok: true; project: NewProject }
  | { ok: false; errors: FormErrors }

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value)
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

export function validateProjectForm(input: ProjectFormInput): ValidationResult {
  const errors: FormErrors = {}

  const title = input.title.trim()
  const description = input.description.trim()
  const category = input.category
  const dueDate = input.dueDate
  const progressText = input.progress.trim()

  if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters.'
  }
  if (description.length < 10) {
    errors.description = 'Description must be at least 10 characters.'
  }
  if (!isCategory(category)) {
    errors.category = 'Please choose a category.'
  }
  if (dueDate === '') {
    errors.dueDate = 'Please choose a due date.'
  } else if (!isIsoDate(dueDate)) {
    errors.dueDate = 'Please enter a valid date.'
  }

  const progress = Number(progressText)
  if (!/^\d+$/.test(progressText) || progress < 0 || progress > 100) {
    errors.progress = 'Progress must be a whole number from 0 to 100.'
  }

  if (!isCategory(category) || Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    project: {
      title,
      description,
      category,
      dueDate,
      progress,
      status: progress === 100 ? 'done' : 'active',
    },
  }
}
