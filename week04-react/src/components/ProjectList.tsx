import type { ReactNode } from "react";
import { filterProjects } from "../filters.ts";
import type { LoadState, Project, ProjectFilter } from "../types.ts";
import ProjectCard from "./ProjectCard.tsx";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox.tsx";

interface ProjectListProps {
  state: LoadState<Project[]>;
  filter: ProjectFilter;
  onRetry: () => void;
}

function projectContent({ state, filter, onRetry }: ProjectListProps): ReactNode {
  switch (state.status) {
    case "loading":
      return <LoadingBox text="Loading projects…" />;
    case "error":
      return <ErrorBox message={state.message} onRetry={onRetry} />;
    case "success": {
      const visible = filterProjects(state.data, filter);
      if (visible.length === 0) {
        return <EmptyBox title="No projects here yet" text="Try another filter." />;
      }
      return (
        <>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </>
      );
    }
    default: {
      const check: never = state;
      return check;
    }
  }
}

function ProjectList({ state, filter, onRetry }: ProjectListProps) {
  return (
    <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3" id="projectGrid">
      {projectContent({ state, filter, onRetry })}
    </div>
  );
}

export default ProjectList;
