import type { CurrentWeather, LoadState, Project } from "../types.ts";
import SectionHeading from "./SectionHeading.tsx";
import StatCard from "./StatCard.tsx";
import WeatherCard from "./WeatherCard.tsx";

interface StatsSectionProps {
  projects: LoadState<Project[]>;
  weather: LoadState<CurrentWeather>;
}

function activeProjectsValue(projects: LoadState<Project[]>): string {
  switch (projects.status) {
    case "loading":
      return "…";
    case "error":
      return "–";
    case "success":
      return String(projects.data.filter((project) => project.status === "active").length);
    default: {
      const check: never = projects;
      return check;
    }
  }
}

function StatsSection({ projects, weather }: StatsSectionProps) {
  return (
    <section className="container-cf py-[34px] pb-4">
      <SectionHeading eyebrow="OVERVIEW" title="Your workspace" layout="end">
        <p className="max-w-[420px] text-sm text-muted">A quick snapshot of what needs attention today.</p>
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          index="01"
          label="Active projects"
          value={activeProjectsValue(projects)}
          note="+1 this month"
          tone="positive"
          accent="primary"
        />
        <StatCard
          index="02"
          label="Tasks completed"
          value="18"
          note="+6 this week"
          tone="positive"
          accent="blue"
        />
        <StatCard index="03" label="Quiz average" value="84%" note="Last 4 quizzes" accent="green" />
        <WeatherCard weather={weather} />
      </div>
    </section>
  );
}

export default StatsSection;
