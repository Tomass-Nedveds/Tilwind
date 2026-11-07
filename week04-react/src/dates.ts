const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

interface DateParts {
  year: number;
  month: number;
  day: number;
}

export function parseDate(iso: string): DateParts {
  const [year = 0, month = 1, day = 1] = iso.split("-").map(Number);
  return { year, month, day };
}

export function monthName(month: number): string {
  return MONTHS[month - 1] ?? "???";
}

export function formatShortDate(iso: string): string {
  const { month, day } = parseDate(iso);
  return `${monthName(month)} ${day}`;
}

export function daysUntil(isoDate: string, today: Date): number {
  const { year, month, day } = parseDate(isoDate);
  const target = Date.UTC(year, month - 1, day);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - now) / 86_400_000);
}

export interface DeadlineBadge {
  label: string;
  className: string;
}

export function getDeadlineBadge(isoDate: string, today: Date): DeadlineBadge {
  const days = daysUntil(isoDate, today);

  let label: string;
  if (days < 0) label = "Overdue";
  else if (days === 0) label = "Today";
  else if (days === 1) label = "1 day";
  else label = `${days} days`;

  let className: string;
  if (days <= 2) className = "bg-[#fdeeee] text-[#c64444]";
  else if (days <= 7) className = "bg-[#fff5de] text-yellow";
  else className = "bg-[#f1f3f6] text-[#6f7788]";

  return { label, className };
}
