import type { Category, CurrentWeather, Deadline, LoadState, Project, ProjectStatus } from './types'

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)
  element.className = className
  if (text !== undefined) {
    element.textContent = text
  }
  return element
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

interface DateParts {
  year: number
  month: number
  day: number
}

function parseDate(iso: string): DateParts {
  const [year = 0, month = 1, day = 1] = iso.split('-').map(Number)
  return { year, month, day }
}

function formatShortDate(iso: string): string {
  const { month, day } = parseDate(iso)
  return `${MONTHS[month - 1] ?? '???'} ${day}`
}

const categoryBadgeClasses: Record<Category, string> = {
  Frontend: 'bg-[#f0edff] text-[#6352ed]',
  API: 'bg-[#eaf3ff] text-[#2f78d6]',
  JavaScript: 'bg-[#e9f8f2] text-[#16875b]',
  Design: 'bg-[#fdeef6] text-[#c2327d]',
}

const categoryBarClasses: Record<Category, string> = {
  Frontend: 'bg-primary',
  API: 'bg-blue',
  JavaScript: 'bg-green',
  Design: 'bg-[#e0559f]',
}

const statusLabels: Record<ProjectStatus, string> = {
  active: 'Active',
  done: 'Done',
}

const statusBadgeClasses: Record<ProjectStatus, string> = {
  active: 'bg-[#eef6ff] text-blue',
  done: 'bg-[#edf9f4] text-green',
}

const cardClasses =
  'project-card rounded-[18px] border border-line bg-surface p-[22px] transition duration-200 ease-out hover:-translate-y-1 hover:border-[#d5d9e6] hover:shadow-[0_18px_50px_rgba(34,45,78,0.08)] focus-within:-translate-y-1 focus-within:shadow-[0_18px_50px_rgba(34,45,78,0.08)]'

const badgeBase = 'inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold'

export function createProjectCard(project: Project): HTMLElement {
  const card = el('article', cardClasses)
  card.dataset.status = project.status

  const top = el('div', 'flex items-center justify-between gap-3')
  top.append(
    el('span', `${badgeBase} ${categoryBadgeClasses[project.category]}`, project.category),
    el('span', `${badgeBase} ${statusBadgeClasses[project.status]}`, statusLabels[project.status]),
  )

  const title = el('h3', 'mb-2 mt-6 text-xl tracking-[-.025em]', project.title)
  const description = el('p', 'm-0 min-h-[66px] text-[13px] text-muted', project.description)

  const dateLabel = project.status === 'done' ? 'Submitted' : 'Due'
  const meta = el('div', 'mb-2.5 mt-[22px] flex items-center justify-between text-[10px] font-bold text-muted')
  meta.append(
    el('span', '', `${dateLabel} ${formatShortDate(project.dueDate)}`),
    el('span', '', `${project.progress}% complete`),
  )

  const track = el('div', 'h-[7px] overflow-hidden rounded-full bg-[#eceef4]')
  const bar = el('div', `h-full rounded-full ${categoryBarClasses[project.category]}`)
  bar.style.width = `${project.progress}%`
  track.append(bar)

  const link = el(
    'a',
    'mt-[18px] inline-block text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    project.status === 'done' ? 'View submission →' : 'Open project →',
  )
  link.href = '#'

  card.append(top, title, description, meta, track, link)
  return card
}

const messageBoxBase = 'col-span-full rounded-[18px] px-6 py-10 text-center'

function createLoadingBox(text: string): HTMLElement {
  const box = el('div', `${messageBoxBase} border border-dashed border-line bg-surface-soft text-sm text-muted`, text)
  box.setAttribute('role', 'status')
  return box
}

function createErrorBox(message: string, onRetry: () => void): HTMLElement {
  const box = el('div', `${messageBoxBase} border border-[#f3d3d3] bg-[#fdf4f4]`)
  box.setAttribute('role', 'alert')

  const button = el(
    'button',
    'mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl border border-line bg-white px-4 text-xs font-bold transition-transform duration-150 hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    'Try again',
  )
  button.type = 'button'
  button.addEventListener('click', onRetry)

  box.append(el('p', 'm-0 text-sm font-bold text-[#c64444]', message), button)
  return box
}

function createEmptyBox(title: string, hint: string): HTMLElement {
  const box = el('div', `${messageBoxBase} border border-dashed border-line bg-surface-soft`)
  box.append(el('strong', 'block text-sm', title), el('p', 'mb-0 mt-1 text-xs text-muted', hint))
  return box
}

export function renderProjects(
  container: HTMLElement,
  state: LoadState<Project[]>,
  onRetry: () => void,
): void {
  switch (state.status) {
    case 'loading':
      container.replaceChildren(createLoadingBox('Loading projects…'))
      return
    case 'error':
      container.replaceChildren(createErrorBox(state.message, onRetry))
      return
    case 'success':
      if (state.data.length === 0) {
        container.replaceChildren(
          createEmptyBox('No projects here yet', 'Try another filter or add a new project below.'),
        )
        return
      }
      container.replaceChildren(...state.data.map(createProjectCard))
      return
    default: {
      const check: never = state
      return check
    }
  }
}

export function renderActiveCount(element: HTMLElement, state: LoadState<Project[]>): void {
  switch (state.status) {
    case 'loading':
      element.textContent = '…'
      return
    case 'error':
      element.textContent = '–'
      return
    case 'success':
      element.textContent = String(state.data.filter((project) => project.status === 'active').length)
      return
    default: {
      const check: never = state
      return check
    }
  }
}

interface DeadlineBadge {
  label: string
  className: string
}

export function daysUntil(isoDate: string, today: Date): number {
  const { year, month, day } = parseDate(isoDate)
  const target = Date.UTC(year, month - 1, day)
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((target - now) / 86_400_000)
}

function getDeadlineBadge(isoDate: string, today: Date): DeadlineBadge {
  const days = daysUntil(isoDate, today)

  let label: string
  if (days < 0) label = 'Overdue'
  else if (days === 0) label = 'Today'
  else if (days === 1) label = '1 day'
  else label = `${days} days`

  let className: string
  if (days <= 2) className = 'bg-[#fdeeee] text-[#c64444]'
  else if (days <= 7) className = 'bg-[#fff5de] text-yellow'
  else className = 'bg-[#f1f3f6] text-[#6f7788]'

  return { label, className }
}

export function createDeadlineRow(deadline: Deadline, isLast: boolean, today: Date): HTMLElement {
  const border = isLast ? '' : 'border-b border-line '
  const row = el(
    'article',
    `${border}grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-1 px-2 py-3.5 sm:grid-cols-[auto_1fr_auto]`,
  )

  const { month, day } = parseDate(deadline.date)
  const dateBox = el(
    'div',
    'row-span-2 grid min-h-[50px] w-[46px] place-items-center rounded-xl bg-surface-soft text-center sm:row-span-1',
  )
  dateBox.append(
    el('strong', 'text-[17px] leading-none', String(day)),
    el('span', 'mt-1 text-[9px] font-extrabold text-muted', (MONTHS[month - 1] ?? '???').toUpperCase()),
  )

  const info = el('div', 'grid gap-[3px]')
  info.append(
    el('strong', 'text-[13px]', deadline.title),
    el('span', 'text-[11px] text-muted', `${deadline.course} · ${deadline.time}`),
  )

  const badge = getDeadlineBadge(deadline.date, today)
  const badgeEl = el(
    'span',
    `col-start-2 row-start-2 inline-flex min-h-[25px] w-fit items-center rounded-full px-[9px] text-[10px] font-extrabold sm:col-start-3 sm:row-start-1 ${badge.className}`,
    badge.label,
  )

  row.append(dateBox, info, badgeEl)
  return row
}

export function renderDeadlines(
  container: HTMLElement,
  state: LoadState<Deadline[]>,
  onRetry: () => void,
  today: Date = new Date(),
): void {
  switch (state.status) {
    case 'loading':
      container.replaceChildren(createLoadingBox('Loading deadlines…'))
      return
    case 'error':
      container.replaceChildren(createErrorBox(state.message, onRetry))
      return
    case 'success': {
      const list = state.data
      if (list.length === 0) {
        container.replaceChildren(createEmptyBox('No upcoming deadlines.', 'New deadlines will appear here.'))
        return
      }
      container.replaceChildren(
        ...list.map((deadline, index) => createDeadlineRow(deadline, index === list.length - 1, today)),
      )
      return
    }
    default: {
      const check: never = state
      return check
    }
  }
}

const weatherDescriptions = new Map<number, string>([
  [0, 'Clear sky'],
  [1, 'Mainly clear'],
  [2, 'Partly cloudy'],
  [3, 'Overcast'],
  [45, 'Fog'],
  [48, 'Rime fog'],
  [51, 'Light drizzle'],
  [53, 'Drizzle'],
  [55, 'Dense drizzle'],
  [56, 'Freezing drizzle'],
  [57, 'Freezing drizzle'],
  [61, 'Light rain'],
  [63, 'Rain'],
  [65, 'Heavy rain'],
  [66, 'Freezing rain'],
  [67, 'Freezing rain'],
  [71, 'Light snow'],
  [73, 'Snow'],
  [75, 'Heavy snow'],
  [77, 'Snow grains'],
  [80, 'Rain showers'],
  [81, 'Rain showers'],
  [82, 'Violent rain showers'],
  [85, 'Snow showers'],
  [86, 'Heavy snow showers'],
  [95, 'Thunderstorm'],
  [96, 'Thunderstorm with hail'],
  [99, 'Thunderstorm with hail'],
])

export function describeWeatherCode(code: number): string {
  return weatherDescriptions.get(code) ?? 'Unknown conditions'
}

export function renderWeather(
  valueElement: HTMLElement,
  detailElement: HTMLElement,
  state: LoadState<CurrentWeather>,
): void {
  switch (state.status) {
    case 'loading':
      valueElement.textContent = '…'
      detailElement.textContent = 'Loading weather…'
      return
    case 'error':
      valueElement.textContent = '–'
      detailElement.textContent = 'Weather unavailable'
      return
    case 'success':
      valueElement.textContent = `${Math.round(state.data.temperature)}°C`
      detailElement.textContent = `${describeWeatherCode(state.data.weatherCode)} · wind ${Math.round(state.data.windSpeed)} km/h`
      return
    default: {
      const check: never = state
      return check
    }
  }
}
