import type { Category, ProjectStatus } from "./types.ts";

export const categoryBadgeClasses: Record<Category, string> = {
  Frontend: "bg-[#f0edff] text-[#6352ed]",
  API: "bg-[#eaf3ff] text-[#2f78d6]",
  JavaScript: "bg-[#e9f8f2] text-[#16875b]",
  Design: "bg-[#fdeef6] text-[#c2327d]",
};

export const categoryBarClasses: Record<Category, string> = {
  Frontend: "bg-primary",
  API: "bg-blue",
  JavaScript: "bg-green",
  Design: "bg-[#e0559f]",
};

export const statusLabels: Record<ProjectStatus, string> = {
  active: "Active",
  done: "Done",
};

export const statusBadgeClasses: Record<ProjectStatus, string> = {
  active: "bg-[#eef6ff] text-blue",
  done: "bg-[#edf9f4] text-green",
};

export const badgeBase =
  "inline-flex min-h-[25px] items-center rounded-full px-[9px] text-[10px] font-extrabold";
