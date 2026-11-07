interface FooterProps {
  note: string;
}

function Footer({ note }: FooterProps) {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-cf flex min-h-[74px] flex-col items-start gap-2 py-4 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between sm:py-0">
        <span>CampusFlow · Web Programming</span>
        <span>{note}</span>
      </div>
    </footer>
  );
}

export default Footer;
