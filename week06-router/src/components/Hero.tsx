import { Link } from "react-router";

function Hero() {
  return (
    <section className="hero-glow py-16 pb-12">
      <div className="container-cf grid items-center gap-8 lg:grid-cols-[1.4fr_.8fr] lg:gap-14">
        <div>
          <span className="mb-2.5 block text-[11px] font-extrabold tracking-[.14em] text-primary">
            MONDAY WORKSPACE
          </span>
          <h1 className="m-0 max-w-[760px] text-[42px] font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-[56px] lg:text-[72px]">
            Build, learn, and ship something useful.
          </h1>
          <p className="mt-6 max-w-[650px] text-lg text-muted">
            Track your current web-development tasks, upcoming deadlines, and project progress in one place.
          </p>
          <div className="mt-[30px] grid gap-3 sm:flex sm:flex-wrap">
            <Link
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-primary px-[18px] text-sm font-bold text-white shadow-[0_12px_24px_rgba(109,93,252,0.24)] transition-transform duration-150 hover:-translate-y-px hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              to="/projects"
            >
              View projects
            </Link>
            <a
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-line bg-white px-[18px] text-sm font-bold transition-transform duration-150 hover:-translate-y-px hover:shadow-[0_10px_24px_rgba(34,45,78,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              href="#resources"
            >
              Open resources
            </a>
          </div>
        </div>

        <aside className="glass-panel rounded-[22px] border border-white/60 p-6 shadow-[0_18px_50px_rgba(34,45,78,0.08)]">
          <p className="mb-[18px] text-[13px] font-bold text-muted">This week</p>
          <div className="mb-[9px] flex items-center justify-between gap-4 text-[13px]">
            <span className="text-muted">Course progress</span>
            <strong>68%</strong>
          </div>
          <div className="h-[9px] overflow-hidden rounded-full bg-[#eceef4]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-[#8e80ff]"
              style={{ width: "68%" }}
            ></div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-[14px] bg-surface-soft px-2.5 py-4 text-center">
              <strong className="block text-xl">4</strong>
              <span className="mt-[3px] block text-[10px] text-muted">Open tasks</span>
            </div>
            <div className="rounded-[14px] bg-surface-soft px-2.5 py-4 text-center">
              <strong className="block text-xl">2</strong>
              <span className="mt-[3px] block text-[10px] text-muted">Due soon</span>
            </div>
            <div className="rounded-[14px] bg-surface-soft px-2.5 py-4 text-center">
              <strong className="block text-xl">7</strong>
              <span className="mt-[3px] block text-[10px] text-muted">Completed</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
