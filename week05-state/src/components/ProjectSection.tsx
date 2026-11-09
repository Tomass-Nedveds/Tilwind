import { useState } from "react";
import type { LoadState, Project, ProjectFilter } from "../types.ts";
import AddProjectForm from "./AddProjectForm.tsx";
import ProjectFilters from "./ProjectFilters.tsx";
import ProjectList from "./ProjectList.tsx";
import SectionHeading from "./SectionHeading.tsx";

interface ProjectSectionProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
}

function ProjectSection({ projects, onRetry, onAdd }: ProjectSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  function handleAdd(project: Project): void {
    onAdd(project);
    setFilter("all");
  }

  return (
    <section className="container-cf py-[34px] pb-4" id="projects">
      <SectionHeading eyebrow="PROJECTS" title="Current work" layout="center">
        <ProjectFilters current={filter} onChange={setFilter} />
      </SectionHeading>
      <ProjectList state={projects} filter={filter} onRetry={onRetry} />
      <div className="mt-[34px]">
        <AddProjectForm disabled={projects.status !== "success"} onAdd={handleAdd} />
      </div>
    </section>
  );
}

export default ProjectSection;
