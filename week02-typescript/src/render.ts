import type { Category, Deadline, Project, ProjectStatus } from './types'

// ---------- Palīgfunkcijas ----------

/** Izveido elementu ar klasēm un (pēc izvēles) tekstu. Teksts vienmēr iet caur textContent. */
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

// ---------- Krāsas (Record nodrošina, ka katrai kategorijai ir sava klase) ----------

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

// ---------- Projekti ----------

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

function createEmptyState(): HTMLElement {
  const box = el(
    'div',
    'col-span-full rounded-[18px] border border-dashed border-line bg-surface-soft px-6 py-10 text-center',
  )
  box.append(
    el('strong', 'block text-sm', 'No projects here yet'),
    el('p', 'mb-0 mt-1 text-xs text-muted', 'Try another filter or add a new project below.'),
  )
  return box
}

export function renderProjects(container: HTMLElement, projects: Project[]): void {
  if (projects.length === 0) {
    container.replaceChildren(createEmptyState())
    return
  }
  container.replaceChildren(...projects.map(createProjectCard))
}

// ---------- Termiņi ----------

interface DeadlineBadge {
  label: string
  className: string
}

/** Cik pilnu dienu līdz datumam (negatīvs skaitlis = termiņš jau pagājis). */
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
  deadlines: Deadline[],
  today: Date = new Date(),
): void {
  container.replaceChildren(
    ...deadlines.map((deadline, index) =>
      createDeadlineRow(deadline, index === deadlines.length - 1, today),
    ),
  )
}
