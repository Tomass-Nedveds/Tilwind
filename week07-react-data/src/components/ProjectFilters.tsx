import type { ProjectFilter } from "../types.ts";

interface ProjectFiltersProps {
  current: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

interface FilterOption {
  value: ProjectFilter;
  label: string;
}

const options: FilterOption[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const activeClasses = `rounded-lg bg-white px-[11px] py-[7px] text-xs font-bold text-text shadow-sm transition-colors ${focusRing}`;
const inactiveClasses = `rounded-lg px-[11px] py-[7px] text-xs font-bold text-muted transition-colors hover:bg-[#f0f2f7] hover:text-text ${focusRing}`;

function ProjectFilters({ current, onChange }: ProjectFiltersProps) {
  return (
    <div className="inline-flex gap-1 rounded-xl border border-line bg-white p-1" aria-label="Project filters">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === current}
          className={option.value === current ? activeClasses : inactiveClasses}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default ProjectFilters;
