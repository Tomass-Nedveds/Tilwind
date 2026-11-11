import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.tsx";
import { fetchDeadlines, fetchProjects, fetchWeather } from "./api.ts";
import type { CurrentWeather, Deadline, LoadState, Project } from "./types.ts";

const container = document.getElementById("root");
if (container === null) {
  throw new Error("Element #root not found.");
}
const root = createRoot(container);

let projects: LoadState<Project[]> = { status: "loading" };
let deadlines: LoadState<Deadline[]> = { status: "loading" };
let weather: LoadState<CurrentWeather> = { status: "loading" };

function render(): void {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App
          projects={projects}
          deadlines={deadlines}
          weather={weather}
          onRetryProjects={() => void loadProjects()}
          onRetryDeadlines={() => void loadDeadlines()}
        />
      </BrowserRouter>
    </StrictMode>,
  );
}

async function load<T>(
  fetcher: () => Promise<T>,
  setState: (state: LoadState<T>) => void,
): Promise<void> {
  setState({ status: "loading" });
  try {
    const data = await fetcher();
    setState({ status: "success", data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    setState({ status: "error", message });
  }
}

function loadProjects(): Promise<void> {
  return load(fetchProjects, (state) => {
    projects = state;
    render();
  });
}

function loadDeadlines(): Promise<void> {
  return load(fetchDeadlines, (state) => {
    deadlines = state;
    render();
  });
}

function loadWeather(): Promise<void> {
  return load(fetchWeather, (state) => {
    weather = state;
    render();
  });
}

void loadProjects();
void loadDeadlines();
void loadWeather();
