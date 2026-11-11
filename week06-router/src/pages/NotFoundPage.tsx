import { Link, useLocation } from "react-router";

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="container-cf py-[34px] pb-16">
      <title>Page not found · CampusFlow</title>
      <div className="rounded-[18px] border border-line bg-surface p-8">
        <p className="mb-2.5 text-[11px] font-extrabold tracking-[.14em] text-primary">404</p>
        <h1 className="m-0 text-[32px] tracking-[-.035em]">Page not found</h1>
        <p className="mb-6 mt-3 text-sm text-muted">{`There is no page at "${pathname}".`}</p>
        <Link
          className="text-xs font-extrabold text-primary hover:text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          to="/"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
