import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Deadline, LoadState } from "../types.ts";
import DeadlineItem from "./DeadlineItem.tsx";
import SectionHeading from "./SectionHeading.tsx";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox.tsx";

interface DeadlineSectionProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
  limit?: number;
}

function deadlineContent({ deadlines, onRetry, limit }: DeadlineSectionProps): ReactNode {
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
      const visible = limit === undefined ? sorted : sorted.slice(0, limit);
      return (
        <>
          {visible.map((deadline) => (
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

function DeadlineSection({ deadlines, onRetry, limit }: DeadlineSectionProps) {
  const isLimited = limit !== undefined;

  return (
    <section className="rounded-[18px] border border-line bg-surface p-6" id="deadlines">
      <SectionHeading eyebrow="DEADLINES" title={isLimited ? "Coming up" : "All deadlines"} layout="inline">
        {isLimited ? (
          <Link
            className="text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            to="/deadlines"
          >
            See all
          </Link>
        ) : null}
      </SectionHeading>
      <div className="grid gap-1">{deadlineContent({ deadlines, onRetry, limit })}</div>
    </section>
  );
}

export default DeadlineSection;
