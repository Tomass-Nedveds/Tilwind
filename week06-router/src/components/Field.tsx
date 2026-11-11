import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  htmlFor: string;
  error: string | undefined;
  wide?: boolean;
  children: ReactNode;
}

function Field({ label, htmlFor, error, wide = false, children }: FieldProps) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-xs font-bold text-text" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      <p className="mt-1 min-h-[16px] text-[11px] font-semibold text-red">{error}</p>
    </div>
  );
}

export default Field;
