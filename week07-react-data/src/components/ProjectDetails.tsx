import { daysUntil, formatShortDate } from "../dates.ts";
import {
  badgeBase,
  categoryBadgeClasses,
  categoryBarClasses,
  statusBadgeClasses,
  statusLabels,
} from "../projectStyles.ts";
import type { Project } from "../types.ts";

interface ProjectDetailsProps {
  project: Project;
}

function dueText(project: Project, today: Date): string {
  const date = formatShortDate(project.dueDate);
  if (project.status === "done") {
    return `Submitted ${date}`;
  }
  const days = daysUntil(project.dueDate, today);
  if (days < 0) {
    return `Overdue since ${date}`;
  }
  if (days === 0) {
    return `Due ${date} — today`;
  }
  return `Due ${date} — in ${days} ${days === 1 ? "day" : "days"}`;
}

function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article className="rounded-[18px] border border-line bg-surface p-7">
      <title>{`${project.title} · CampusFlow`}</title>
      <div className="flex items-center justify-between gap-3">
        <span className={`${badgeBase} ${categoryBadgeClasses[project.category]}`}>{project.category}</span>
        <span className={`${badgeBase} ${statusBadgeClasses[project.status]}`}>
          {statusLabels[project.status]}
        </span>
      </div>
      <h1 className="mb-3 mt-6 text-[32px] tracking-[-.035em]">{project.title}</h1>
      <p className="m-0 max-w-[620px] text-sm text-muted">{project.description}</p>
      <div className="mb-2.5 mt-7 flex items-center justify-between text-xs font-bold text-muted">
        <span>{dueText(project, new Date())}</span>
        <span>{project.progress}% complete</span>
      </div>
      <div className="h-[9px] overflow-hidden rounded-full bg-[#eceef4]">
        <div
          className={`h-full rounded-full ${categoryBarClasses[project.category]}`}
          style={{ width: `${project.progress}%` }}
        ></div>
      </div>
    </article>
  );
}

export default ProjectDetails;
