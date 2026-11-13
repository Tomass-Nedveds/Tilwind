import DeadlineSection from "../components/DeadlineSection.tsx";
import type { Deadline, LoadState } from "../types.ts";

interface DeadlinesPageProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

function DeadlinesPage({ deadlines, onRetry }: DeadlinesPageProps) {
  return (
    <div className="container-cf py-[34px] pb-16">
      <title>Deadlines · CampusFlow</title>
      <DeadlineSection deadlines={deadlines} onRetry={onRetry} />
    </div>
  );
}

export default DeadlinesPage;
