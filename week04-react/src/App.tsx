import DeadlineSection from "./components/DeadlineSection.tsx";
import Footer from "./components/Footer.tsx";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import ProjectSection from "./components/ProjectSection.tsx";
import Resources from "./components/Resources.tsx";
import StatsSection from "./components/StatsSection.tsx";
import UpdateBanner from "./components/UpdateBanner.tsx";
import type { CurrentWeather, Deadline, LoadState, Project } from "./types.ts";

interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

function App({ projects, deadlines, weather, onRetryProjects, onRetryDeadlines }: AppProps) {
  return (
    <>
      <UpdateBanner />
      <Header userName="Alex Student" userInitials="AZ" course="Web Programming" />
      <main>
        <Hero />
        <StatsSection projects={projects} weather={weather} />
        <ProjectSection projects={projects} onRetry={onRetryProjects} />
        <section className="container-cf grid gap-[18px] py-[34px] pb-16 lg:grid-cols-[1.45fr_.75fr]">
          <DeadlineSection deadlines={deadlines} onRetry={onRetryDeadlines} />
          <Resources />
        </section>
      </main>
      <Footer note="Starter project for CSS → Tailwind migration" />
    </>
  );
}

export default App;
