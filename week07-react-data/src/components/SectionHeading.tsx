import type { ReactNode } from "react";

type SectionLayout = "center" | "end" | "inline";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  layout?: SectionLayout;
  children?: ReactNode;
}

const layoutClasses: Record<SectionLayout, string> = {
  center: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
  end: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
  inline: "flex items-center justify-between gap-6",
};

function SectionHeading({ eyebrow, title, layout = "center", children }: SectionHeadingProps) {
  return (
    <div className={`mb-5 ${layoutClasses[layout]}`}>
      <div>
        <p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-primary">{eyebrow}</p>
        <h2 className="m-0 text-[28px] tracking-[-.035em]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default SectionHeading;
