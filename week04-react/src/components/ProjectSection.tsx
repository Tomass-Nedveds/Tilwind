import { useState } from "react";
import type { LoadState, Project, ProjectFilter } from "../types.ts";
import ProjectFilters from "./ProjectFilters.tsx";
import ProjectList from "./ProjectList.tsx";
import SectionHeading from "./SectionHeading.tsx";

interface ProjectSectionProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

function ProjectSection({ projects, onRetry }: ProjectSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  return (
    <section className="container-cf py-[34px] pb-4" id="projects">
      <SectionHeading eyebrow="PROJECTS" title="Current work" layout="center">
        <ProjectFilters current={filter} onChange={setFilter} />
      </SectionHeading>
      <ProjectList state={projects} filter={filter} onRetry={onRetry} />
    </section>
  );
}

export default ProjectSection;
