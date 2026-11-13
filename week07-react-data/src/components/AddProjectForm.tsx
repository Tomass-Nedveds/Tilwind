import { useState, type SubmitEvent } from "react";
import { CATEGORIES } from "../types.ts";
import type { Project } from "../types.ts";
import {
  DESCRIPTION_MAX,
  EMPTY_FORM,
  validate,
  type FieldName,
  type FormErrors,
  type FormValues,
} from "../validation.ts";
import Field from "./Field.tsx";

interface AddProjectFormProps {
  disabled: boolean;
  onAdd: (project: Project) => void;
}

const inputClasses =
  "w-full rounded-[10px] border border-line bg-white px-3 py-2.5 text-sm text-text transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[invalid=true]:border-red";

function AddProjectForm({ disabled, onAdd }: AddProjectFormProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  const descriptionLength = values.description.length;
  const isDescriptionTooLong = descriptionLength > DESCRIPTION_MAX;

  function update(name: FieldName, value: string): void {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (disabled) {
      return;
    }

    const result = validate(values);
    if (!result.ok) {
      setErrors(result.errors);
      setMessage("");
      return;
    }

    onAdd(result.project);
    setValues(EMPTY_FORM);
    setErrors({});
    setMessage(`"${result.project.title}" added.`);
  }

  return (
    <div className="rounded-[18px] border border-line bg-surface p-6" id="add-project">
      <p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-primary">NEW PROJECT</p>
      <h2 className="m-0 text-[28px] tracking-[-.035em]">Add a project</h2>
      <p className="mb-[18px] mt-2 text-[13px] text-muted">
        New projects are saved in your browser and stay after reload.
      </p>

      <form className="grid gap-x-4 sm:grid-cols-2" noValidate onSubmit={handleSubmit}>
        <Field label="Title" htmlFor="title" error={errors.title}>
          <input
            id="title"
            name="title"
            type="text"
            autoComplete="off"
            className={inputClasses}
            aria-invalid={errors.title !== undefined}
            value={values.title}
            onChange={(event) => update("title", event.target.value)}
          />
        </Field>

        <Field label="Category" htmlFor="category" error={errors.category}>
          <select
            id="category"
            name="category"
            className={inputClasses}
            aria-invalid={errors.category !== undefined}
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
          >
            <option value="">Choose…</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Description" htmlFor="description" error={errors.description} wide>
          <textarea
            id="description"
            name="description"
            rows={3}
            className={inputClasses}
            aria-invalid={errors.description !== undefined}
            value={values.description}
            onChange={(event) => update("description", event.target.value)}
          />
          <p className={`mb-0 mt-1 text-right text-[11px] ${isDescriptionTooLong ? "font-bold text-red" : "text-muted"}`}>
            {descriptionLength}/{DESCRIPTION_MAX}
          </p>
        </Field>

        <Field label="Due date" htmlFor="dueDate" error={errors.dueDate}>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            className={inputClasses}
            aria-invalid={errors.dueDate !== undefined}
            value={values.dueDate}
            onChange={(event) => update("dueDate", event.target.value)}
          />
        </Field>

        <Field label="Progress (%)" htmlFor="progress" error={errors.progress}>
          <input
            id="progress"
            name="progress"
            type="number"
            min="0"
            max="100"
            step="1"
            placeholder="0"
            className={inputClasses}
            aria-invalid={errors.progress !== undefined}
            value={values.progress}
            onChange={(event) => update("progress", event.target.value)}
          />
        </Field>

        <div className="mt-1 flex flex-wrap items-center gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={disabled}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-[18px] text-sm font-bold text-white shadow-[0_12px_24px_rgba(109,93,252,0.24)] transition-transform duration-150 hover:-translate-y-px hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            Add project
          </button>
          <p role="status" className="m-0 text-xs font-bold text-green">
            {message}
          </p>
        </div>
      </form>
    </div>
  );
}

export default AddProjectForm;
