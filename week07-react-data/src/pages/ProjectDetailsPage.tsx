import type { ReactNode } from "react";
import { Link, useParams } from "react-router";
import ProjectDetails from "../components/ProjectDetails.tsx";
import { EmptyBox, ErrorBox, LoadingBox } from "../components/StateBox.tsx";
import type { LoadState, Project } from "../types.ts";

interface ProjectDetailsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

function ProjectDetailsPage({ projects, onRetry }: ProjectDetailsPageProps) {
  const { projectId } = useParams();

  function content(): ReactNode {
    switch (projects.status) {
      case "loading":
        return <LoadingBox text="Loading project…" />;
      case "error":
        return <ErrorBox message={projects.message} onRetry={onRetry} />;
      case "success": {
        const project = projects.data.find((item) => item.id === projectId);
        if (project === undefined) {
          return (
            <EmptyBox title="Project not found" text={`There is no project with id "${projectId}".`} />
          );
        }
        return <ProjectDetails project={project} />;
      }
      default: {
        const check: never = projects;
        return check;
      }
    }
  }

  return (
    <div className="container-cf py-[34px] pb-16">
      <Link
        className="mb-5 inline-block text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        to="/projects"
      >
        ← All projects
      </Link>
      <div className="grid">{content()}</div>
    </div>
  );
}

export default ProjectDetailsPage;
