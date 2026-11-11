import { Outlet } from "react-router";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";
import UpdateBanner from "./UpdateBanner.tsx";

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <UpdateBanner />
      <Header userName="Alex Student" userInitials="AZ" course="Web Programming" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer note="Week 6 — Routing" />
    </div>
  );
}

export default Layout;
