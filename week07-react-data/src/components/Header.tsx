import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

interface HeaderProps {
  userName: string;
  userInitials: string;
  course: string;
}

interface NavItem {
  label: string;
  to: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Deadlines", to: "/deadlines" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const currentLinkClasses = `rounded-[10px] bg-[#f1f3f8] px-3 py-2.5 text-sm font-semibold text-text transition-colors duration-150 ${focusRing}`;
const otherLinkClasses = `rounded-[10px] px-3 py-2.5 text-sm font-semibold text-muted transition-colors duration-150 hover:bg-[#f1f3f8] hover:text-text ${focusRing}`;

function navClass({ isActive }: { isActive: boolean }): string {
  return isActive ? currentLinkClasses : otherLinkClasses;
}

function Header({ userName, userInitials, course }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu(): void {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    function handleKey(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/90 bg-white/95 backdrop-blur-xl">
      <div className="container-cf flex min-h-[72px] items-center gap-4 md:gap-7">
        <Link className="inline-flex items-center gap-2.5 font-extrabold tracking-tight" to="/" onClick={closeMenu}>
          <span className="grid h-[38px] w-[38px] place-items-center rounded-xl bg-gradient-to-br from-primary to-[#8a7dff] text-[13px] text-white shadow-[0_8px_20px_rgba(109,93,252,0.28)]">
            CF
          </span>
          <span>CampusFlow</span>
        </Link>

        <button
          type="button"
          id="menuButton"
          className={`ml-auto grid h-[42px] w-[42px] place-items-center rounded-[10px] p-2.5 md:ml-0 md:hidden ${focusRing}`}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="block h-0.5 w-full rounded-full bg-text"></span>
          <span className="my-[5px] block h-0.5 w-full rounded-full bg-text"></span>
          <span className="block h-0.5 w-full rounded-full bg-text"></span>
        </button>

        <nav
          id="mainNav"
          className={`${isMenuOpen ? "flex" : "hidden"} absolute left-5 right-5 top-[72px] z-40 flex-col items-stretch gap-1 rounded-2xl border border-line bg-white p-2.5 shadow-xl md:static md:ml-[18px] md:flex md:flex-row md:items-center md:gap-1.5 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navItems.map((item) => (
            <NavLink key={item.to} className={navClass} to={item.to} onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 md:ml-auto">
          <div className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#172033] text-xs font-extrabold text-white ring-2 ring-primary/15 ring-offset-2">
            {userInitials}
          </div>
          <div className="hidden gap-px sm:grid">
            <strong className="text-[13px]">{userName}</strong>
            <span className="text-[11px] text-muted">{course}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
