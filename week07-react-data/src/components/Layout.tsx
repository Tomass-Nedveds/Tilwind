import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";
import UpdateBanner from "./UpdateBanner.tsx";

function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <UpdateBanner />
      <Header userName="Alex Student" userInitials="AZ" course="Web Programming" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer note="Week 7 — Data in React" />
    </div>
  );
}

export default Layout;
