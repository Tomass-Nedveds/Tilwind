import DeadlineSection from "../components/DeadlineSection.tsx";
import Hero from "../components/Hero.tsx";
import Resources from "../components/Resources.tsx";
import StatsSection from "../components/StatsSection.tsx";
import type { CurrentWeather, Deadline, LoadState, Project } from "../types.ts";

interface DashboardPageProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryDeadlines: () => void;
}

function DashboardPage({ projects, deadlines, weather, onRetryDeadlines }: DashboardPageProps) {
  return (
    <>
      <title>Dashboard · CampusFlow</title>
      <Hero />
      <StatsSection projects={projects} weather={weather} />
      <section className="container-cf grid gap-[18px] py-[34px] pb-16 lg:grid-cols-[1.45fr_.75fr]">
        <DeadlineSection deadlines={deadlines} onRetry={onRetryDeadlines} limit={3} />
        <Resources />
      </section>
    </>
  );
}

export default DashboardPage;
