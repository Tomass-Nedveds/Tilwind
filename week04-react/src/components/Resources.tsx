interface ResourceLink {
  index: string;
  title: string;
  description: string;
}

const resourceLinks: ResourceLink[] = [
  { index: "01", title: "Course repository", description: "Starter code and weekly tasks" },
  { index: "02", title: "Reference notes", description: "Quick examples and explanations" },
  { index: "03", title: "Submission guide", description: "Checklist before you submit" },
];

function Resources() {
  return (
    <aside className="rounded-[18px] border border-line bg-surface p-6" id="resources">
      <p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-primary">RESOURCES</p>
      <h2 className="m-0 text-[28px] tracking-[-.035em]">Useful links</h2>
      <p className="mb-[18px] mt-2 text-[13px] text-muted">
        Keep these close while working through the project.
      </p>
      <div className="grid gap-2">
        {resourceLinks.map((link) => (
          <a
            key={link.index}
            className="flex items-center gap-3 rounded-[13px] border border-line p-3 transition-colors hover:border-[#cacfe0] hover:bg-surface-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href="#"
          >
            <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-[#f0edff] text-[10px] font-extrabold text-primary">
              {link.index}
            </span>
            <span className="grid gap-0.5">
              <strong className="text-xs">{link.title}</strong>
              <small className="text-[10px] text-muted">{link.description}</small>
            </span>
          </a>
        ))}
      </div>
      <div className="mt-[18px] rounded-[13px] border border-[#f3e4b6] bg-[#fff8e8] p-3.5">
        <strong className="text-[11px] text-[#9a6c16]">Tip</strong>
        <p className="mt-1 text-[11px] text-[#735d34]">
          Use browser DevTools while migrating the page. Compare computed styles before and after each change.
        </p>
      </div>
    </aside>
  );
}

export default Resources;
