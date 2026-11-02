export type ProjectStatus = 'active' | 'done'

export const CATEGORIES = ['Frontend', 'API', 'JavaScript', 'Design'] as const

export type Category = (typeof CATEGORIES)[number]

export type ProjectFilter = ProjectStatus | 'all'

export interface Project {
  id: string
  title: string
  description: string
  category: Category
  status: ProjectStatus
  dueDate: string
  progress: number
}

export interface Deadline {
  title: string
  course: string
  date: string
  time: string
}
