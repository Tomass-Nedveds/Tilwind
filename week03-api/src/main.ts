import './style.css'
import { fetchDeadlines, fetchProjects, fetchWeather } from './api'
import { queryElement } from './dom'
import { filterProjects, isProjectFilter } from './filters'
import { renderActiveCount, renderDeadlines, renderProjects, renderWeather } from './render'
import { loadLocalProjects, saveLocalProjects } from './storage'
import { CATEGORIES } from './types'
import type { CurrentWeather, Deadline, LoadState, Project, ProjectFilter } from './types'
import { FORM_FIELDS, validateProjectForm } from './validation'
import type { FormErrors, ProjectFormInput } from './validation'

let apiProjects: LoadState<Project[]> = { status: 'loading' }
let deadlinesState: LoadState<Deadline[]> = { status: 'loading' }
let weatherState: LoadState<CurrentWeather> = { status: 'loading' }

let localProjects: Project[] = loadLocalProjects()
let currentFilter: ProjectFilter = 'all'

const projectGrid = queryElement('#projectGrid', HTMLElement)
const deadlineList = queryElement('#deadlineList', HTMLElement)
const activeCount = queryElement('#activeProjectsCount', HTMLElement)
const weatherValue = queryElement('#weatherValue', HTMLElement)
const weatherDetail = queryElement('#weatherDetail', HTMLElement)
const addProjectButton = queryElement('#addProjectButton', HTMLButtonElement)

async function load<T>(
  fetcher: () => Promise<T>,
  setState: (state: LoadState<T>) => void,
): Promise<void> {
  setState({ status: 'loading' })
  try {
    const data = await fetcher()
    setState({ status: 'success', data })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Something went wrong.'
    setState({ status: 'error', message })
  }
}

function mapState<T, U>(state: LoadState<T>, transform: (data: T) => U): LoadState<U> {
  if (state.status === 'success') {
    return { status: 'success', data: transform(state.data) }
  }
  return state
}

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

function renderProjectsSection(): void {
  const allProjects = mapState(apiProjects, (api) => [...api, ...localProjects])

  if (projectGrid) {
    const visible = mapState(allProjects, (list) => filterProjects(list, currentFilter))
    renderProjects(projectGrid, visible, retryProjects)
  }
  if (activeCount) {
    renderActiveCount(activeCount, allProjects)
  }
  if (addProjectButton) {
    addProjectButton.disabled = apiProjects.status !== 'success'
  }
  updateFilterButtons()
}

function renderDeadlinesSection(): void {
  if (deadlineList) {
    renderDeadlines(deadlineList, deadlinesState, retryDeadlines)
  }
}

function renderWeatherSection(): void {
  if (weatherValue && weatherDetail) {
    renderWeather(weatherValue, weatherDetail, weatherState)
  }
}

function loadProjectsSection(): Promise<void> {
  return load(fetchProjects, (state) => {
    apiProjects = state
    renderProjectsSection()
  })
}

function loadDeadlinesSection(): Promise<void> {
  return load(fetchDeadlines, (state) => {
    deadlinesState = state
    renderDeadlinesSection()
  })
}

function loadWeatherSection(): Promise<void> {
  return load(fetchWeather, (state) => {
    weatherState = state
    renderWeatherSection()
  })
}

function retryProjects(): void {
  void loadProjectsSection()
}

function retryDeadlines(): void {
  void loadDeadlinesSection()
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.filter
    if (!isProjectFilter(value)) {
      return
    }
    currentFilter = value
    renderProjectsSection()
  })
})

const menuButton = queryElement('#menuButton', HTMLButtonElement)
const mainNav = queryElement('#mainNav', HTMLElement)

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('flex')
    mainNav.classList.toggle('hidden')
    menuButton.setAttribute('aria-expanded', String(isOpen))
  })
}

const banner = queryElement('#updateBanner', HTMLElement)
const bannerDismiss = queryElement('#updateBannerDismiss', HTMLButtonElement)

if (banner && bannerDismiss) {
  bannerDismiss.addEventListener('click', () => banner.remove())
}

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
    if (apiProjects.status !== 'success') {
      return
    }
    if (formStatus) {
      formStatus.textContent = ''
    }

    const result = validateProjectForm(readFormInput(projectForm))
    if (!result.ok) {
      showErrors(projectForm, result.errors)?.focus()
      return
    }

    const project: Project = { id: createId(), ...result.project }
    localProjects = [...localProjects, project]
    saveLocalProjects(localProjects)

    currentFilter = 'all'
    renderProjectsSection()

    projectForm.reset()
    showErrors(projectForm, {})
    if (formStatus) {
      formStatus.textContent = 'Project added.'
    }
  })
}

void loadProjectsSection()
void loadDeadlinesSection()
void loadWeatherSection()
