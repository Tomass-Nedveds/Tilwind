import { isCategory, isIsoDate } from "./guards.ts";
import type { Project } from "./types.ts";

export interface FormValues {
  title: string;
  description: string;
  category: string;
  dueDate: string;
  progress: string;
}

export type FieldName = keyof FormValues;
export type FormErrors = Partial<Record<FieldName, string>>;

export const EMPTY_FORM: FormValues = {
  title: "",
  description: "",
  category: "",
  dueDate: "",
  progress: "",
};

export const DESCRIPTION_MAX = 200;

export type ValidationResult = { ok: true; project: Project } | { ok: false; errors: FormErrors };

function createId(): string {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `project-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function validate(values: FormValues): ValidationResult {
  const errors: FormErrors = {};

  const title = values.title.trim();
  const description = values.description.trim();
  const category = values.category;
  const dueDate = values.dueDate;
  const progressText = values.progress.trim();

  if (title.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  }

  if (description.length < 10) {
    errors.description = "Description must be at least 10 characters.";
  } else if (description.length > DESCRIPTION_MAX) {
    errors.description = `Description must be at most ${DESCRIPTION_MAX} characters.`;
  }

  if (!isCategory(category)) {
    errors.category = "Please choose a category.";
  }

  if (dueDate === "") {
    errors.dueDate = "Please choose a due date.";
  } else if (!isIsoDate(dueDate)) {
    errors.dueDate = "Please enter a valid date.";
  }

  const progress = Number(progressText);
  if (!/^\d+$/.test(progressText) || progress > 100) {
    errors.progress = "Progress must be a whole number from 0 to 100.";
  }

  if (!isCategory(category) || Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    project: {
      id: createId(),
      title,
      description,
      category,
      status: progress === 100 ? "done" : "active",
      dueDate,
      progress,
    },
  };
}
