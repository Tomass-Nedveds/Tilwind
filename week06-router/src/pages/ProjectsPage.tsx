import ProjectSection from "../components/ProjectSection.tsx";
import type { LoadState, Project } from "../types.ts";

interface ProjectsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
}

function ProjectsPage({ projects, onRetry, onAdd }: ProjectsPageProps) {
  return (
    <div className="pb-12">
      <title>Projects · CampusFlow</title>
      <ProjectSection projects={projects} onRetry={onRetry} onAdd={onAdd} />
    </div>
  );
}

export default ProjectsPage;
