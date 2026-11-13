import { fetchDeadlines, fetchProjects } from "./api.ts";
import { isProjectList } from "./guards.ts";
import { useFetch } from "./hooks/useFetch.ts";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import DeadlinesPage from "./pages/DeadlinesPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import ProjectDetailsPage from "./pages/ProjectDetailsPage.tsx";
import ProjectsPage from "./pages/ProjectsPage.tsx";
import type { LoadState, Project } from "./types.ts";

const STORAGE_KEY = "campusflow.week07.localProjects";

function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== "success") {
    return state;
  }
  return { status: "success", data: [...state.data, ...local] };
}

function App() {
  const { state: projects, retry: onRetryProjects } = useFetch(fetchProjects);
  const { state: deadlines, retry: onRetryDeadlines } = useFetch(fetchDeadlines);
  const [localProjects, setLocalProjects] = useLocalStorage<Project[]>(STORAGE_KEY, [], isProjectList);
  const allProjects = withLocalProjects(projects, localProjects);

  function handleAdd(project: Project): void {
    setLocalProjects([...localProjects, project]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <DashboardPage
              projects={allProjects}
              deadlines={deadlines}
              onRetryDeadlines={onRetryDeadlines}
            />
          }
        />
        <Route
          path="projects"
          element={<ProjectsPage projects={allProjects} onRetry={onRetryProjects} onAdd={handleAdd} />}
        />
        <Route
          path="projects/:projectId"
          element={<ProjectDetailsPage projects={allProjects} onRetry={onRetryProjects} />}
        />
        <Route path="deadlines" element={<DeadlinesPage deadlines={deadlines} onRetry={onRetryDeadlines} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
