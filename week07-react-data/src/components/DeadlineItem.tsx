import { getDeadlineBadge, monthName, parseDate } from "../dates.ts";
import type { Deadline } from "../types.ts";

interface DeadlineItemProps {
  deadline: Deadline;
}

function DeadlineItem({ deadline }: DeadlineItemProps) {
  const { month, day } = parseDate(deadline.date);
  const badge = getDeadlineBadge(deadline.date, new Date());

  return (
    <article className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-1 border-b border-line px-2 py-3.5 last:border-b-0 sm:grid-cols-[auto_1fr_auto]">
      <div className="row-span-2 grid min-h-[50px] w-[46px] place-items-center rounded-xl bg-surface-soft text-center sm:row-span-1">
        <strong className="text-[17px] leading-none">{day}</strong>
        <span className="mt-1 text-[9px] font-extrabold text-muted">{monthName(month).toUpperCase()}</span>
      </div>
      <div className="grid gap-[3px]">
        <strong className="text-[13px]">{deadline.title}</strong>
        <span className="text-[11px] text-muted">
          {deadline.course} · {deadline.time}
        </span>
      </div>
      <span
        className={`col-start-2 row-start-2 inline-flex min-h-[25px] w-fit items-center rounded-full px-[9px] text-[10px] font-extrabold sm:col-start-3 sm:row-start-1 ${badge.className}`}
      >
        {badge.label}
      </span>
    </article>
  );
}

export default DeadlineItem;
