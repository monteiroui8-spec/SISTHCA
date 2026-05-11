import { Outlet } from "@tanstack/react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageLoader } from "./PageLoader";

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageLoader />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
