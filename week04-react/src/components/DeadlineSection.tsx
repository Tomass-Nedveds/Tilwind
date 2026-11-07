import type { ReactNode } from "react";
import type { Deadline, LoadState } from "../types.ts";
import DeadlineItem from "./DeadlineItem.tsx";
import SectionHeading from "./SectionHeading.tsx";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox.tsx";

interface DeadlineSectionProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

function deadlineContent({ deadlines, onRetry }: DeadlineSectionProps): ReactNode {
  switch (deadlines.status) {
    case "loading":
      return <LoadingBox text="Loading deadlines…" />;
    case "error":
      return <ErrorBox message={deadlines.message} onRetry={onRetry} />;
    case "success": {
      if (deadlines.data.length === 0) {
        return <EmptyBox title="No upcoming deadlines." text="New deadlines will appear here." />;
      }
      const sorted = [...deadlines.data].sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
      );
      return (
        <>
          {sorted.map((deadline) => (
            <DeadlineItem key={`${deadline.date}-${deadline.time}-${deadline.title}`} deadline={deadline} />
          ))}
        </>
      );
    }
    default: {
      const check: never = deadlines;
      return check;
    }
  }
}

function DeadlineSection({ deadlines, onRetry }: DeadlineSectionProps) {
  return (
    <section className="rounded-[18px] border border-line bg-surface p-6" id="deadlines">
      <SectionHeading eyebrow="DEADLINES" title="Coming up" layout="inline">
        <a
          className="text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href="#"
        >
          See all
        </a>
      </SectionHeading>
      <div className="grid gap-1">
        {deadlineContent({ deadlines, onRetry })}
      </div>
    </section>
  );
}

export default DeadlineSection;
