import './style.css'
import { deadlines } from './data'
import { queryElement } from './dom'
import { filterProjects, isProjectFilter } from './filters'
import { renderDeadlines, renderProjects } from './render'
import { loadProjects, saveProjects } from './storage'
import { CATEGORIES } from './types'
import type { Project, ProjectFilter } from './types'
import { FORM_FIELDS, validateProjectForm } from './validation'
import type { FormErrors, ProjectFormInput } from './validation'

// ---------- Stāvoklis ----------

let projects: Project[] = loadProjects()
let currentFilter: ProjectFilter = 'all'

// ---------- Elementi (katrs var būt null) ----------

const projectGrid = queryElement('#projectGrid', HTMLElement)
const deadlineList = queryElement('#deadlineList', HTMLElement)
const activeCount = queryElement('#activeProjectsCount', HTMLElement)

// ---------- Zīmēšana ----------

const activeClasses = ['active', 'bg-white', 'text-text', 'shadow-sm']
const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-button')

function updateFilterButtons(): void {
  filterButtons.forEach((button) => {
    const isCurrent = button.dataset.filter === currentFilter
    button.classList.remove(...activeClasses, 'text-muted')
    button.classList.add(...(isCurrent ? activeClasses : ['text-muted']))
    button.setAttribute('aria-pressed', String(isCurrent))
  })
}

function render(): void {
  if (projectGrid) {
    renderProjects(projectGrid, filterProjects(projects, currentFilter))
  }
  if (activeCount) {
    activeCount.textContent = String(projects.filter((p) => p.status === 'active').length)
  }
  updateFilterButtons()
}

// ---------- Filtri ----------

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.filter
    if (!isProjectFilter(value)) {
      return
    }
    currentFilter = value
    render()
  })
})

// ---------- Mobilā navigācija ----------

const menuButton = queryElement('#menuButton', HTMLButtonElement)
const mainNav = queryElement('#mainNav', HTMLElement)

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('flex')
    mainNav.classList.toggle('hidden')
    menuButton.setAttribute('aria-expanded', String(isOpen))
  })
}

// ---------- Paziņojuma banneris ----------

const banner = queryElement('#updateBanner', HTMLElement)
const bannerDismiss = queryElement('#updateBannerDismiss', HTMLButtonElement)

if (banner && bannerDismiss) {
  bannerDismiss.addEventListener('click', () => banner.remove())
}

// ---------- Jauna projekta forma ----------

const projectForm = queryElement('#projectForm', HTMLFormElement)
const categorySelect = queryElement('#category', HTMLSelectElement)
const formStatus = queryElement('#formStatus', HTMLElement)

if (categorySelect) {
  for (const category of CATEGORIES) {
    const option = document.createElement('option')
    option.value = category
    option.textContent = category
    categorySelect.append(option)
  }
}

function readString(data: FormData, name: string): string {
  const value = data.get(name)
  return typeof value === 'string' ? value : ''
}

function readFormInput(form: HTMLFormElement): ProjectFormInput {
  const data = new FormData(form)
  return {
    title: readString(data, 'title'),
    description: readString(data, 'description'),
    category: readString(data, 'category'),
    dueDate: readString(data, 'dueDate'),
    progress: readString(data, 'progress'),
  }
}

function showErrors(form: HTMLFormElement, errors: FormErrors): HTMLElement | null {
  let firstInvalid: HTMLElement | null = null

  for (const field of FORM_FIELDS) {
    const message = errors[field] ?? ''
    const errorElement = queryElement(`[data-error-for="${field}"]`, HTMLElement, form)
    if (errorElement) {
      errorElement.textContent = message
    }

    const control = form.elements.namedItem(field)
    if (control instanceof HTMLElement) {
      control.setAttribute('aria-invalid', String(message !== ''))
      if (message !== '' && firstInvalid === null) {
        firstInvalid = control
      }
    }
  }
  return firstInvalid
}

function createId(): string {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `project-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

if (projectForm) {
  projectForm.addEventListener('submit', (event) => {
    event.preventDefault()
    if (formStatus) {
      formStatus.textContent = ''
    }

    const result = validateProjectForm(readFormInput(projectForm))
    if (!result.ok) {
      showErrors(projectForm, result.errors)?.focus()
      return
    }

    const project: Project = { id: createId(), ...result.project }
    projects = [...projects, project]
    saveProjects(projects)

    currentFilter = 'all'
    render()

    projectForm.reset()
    showErrors(projectForm, {})
    if (formStatus) {
      formStatus.textContent = 'Project added.'
    }
  })
}

// ---------- Start ----------

if (deadlineList) {
  renderDeadlines(deadlineList, deadlines)
}
render()
