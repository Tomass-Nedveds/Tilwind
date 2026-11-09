import { formatShortDate } from "../dates.ts";
import type { Category, Project, ProjectStatus } from "../types.ts";

interface ProjectCardProps {
  project: Project;
}

const categoryBadgeClasses: Record<Category, string> = {
  Frontend: "bg-[#f0edff] text-[#6352ed]",
  API: "bg-[#eaf3ff] text-[#2f78d6]",
  JavaScript: "bg-[#e9f8f2] text-[#16875b]",
  Design: "bg-[#fdeef6] text-[#c2327d]",
};

const categoryBarClasses: Record<Category, string> = {
  Frontend: "bg-primary",
  API: "bg-blue",
  JavaScript: "bg-green",
  Design: "bg-[#e0559f]",
};

const statusLabels: Record<ProjectStatus, string> = {
  active: "Active",
  done: "Done",
};

const statusBadgeClasses: Record<ProjectStatus, string> = {
  active: "bg-[#eef6ff] text-blue",
  done: "bg-[#edf9f4] text-green",
};

const badgeBase = "inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold";

function ProjectCard({ project }: ProjectCardProps) {
  const isDone = project.status === "done";

  return (
    <article
      className="project-card rounded-[18px] border border-line bg-surface p-[22px] transition duration-200 ease-out hover:-translate-y-1 hover:border-[#d5d9e6] hover:shadow-[0_18px_50px_rgba(34,45,78,0.08)] focus-within:-translate-y-1 focus-within:shadow-[0_18px_50px_rgba(34,45,78,0.08)]"
      data-status={project.status}
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`${badgeBase} ${categoryBadgeClasses[project.category]}`}>{project.category}</span>
        <span className={`${badgeBase} ${statusBadgeClasses[project.status]}`}>
          {statusLabels[project.status]}
        </span>
      </div>
      <h3 className="mb-2 mt-6 text-xl tracking-[-.025em]">{project.title}</h3>
      <p className="m-0 min-h-[66px] text-[13px] text-muted">{project.description}</p>
      <div className="mb-2.5 mt-[22px] flex items-center justify-between text-[10px] font-bold text-muted">
        <span>
          {isDone ? "Submitted" : "Due"} {formatShortDate(project.dueDate)}
        </span>
        <span>{project.progress}% complete</span>
      </div>
      <div className="h-[7px] overflow-hidden rounded-full bg-[#eceef4]">
        <div
          className={`h-full rounded-full ${categoryBarClasses[project.category]}`}
          style={{ width: `${project.progress}%` }}
        ></div>
      </div>
      <a
        className="mt-[18px] inline-block text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        href="#"
      >
        {isDone ? "View submission →" : "Open project →"}
      </a>
    </article>
  );
}

export default ProjectCard;
