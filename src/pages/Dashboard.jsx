import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import OverviewPage from "./OverviewPage";
import UsersPage from "./UsersPage";
import SettingsPage from "./SettingsPage";

const PAGE_META = {
  Home: { title: "Overview", subtitle: null },
  Users: { title: "Users", subtitle: "Manage your team and permissions" },
  Analytics: { title: "Analytics", subtitle: "Coming soon" },
  Settings: { title: "Settings", subtitle: "Manage your account preferences" },
};

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState("Home");

  const meta = PAGE_META[page] || PAGE_META.Home;

  return (
    <div className="flex min-h-screen bg-[var(--bg-app)]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        active={page}
        onNavigate={setPage}
      />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="max-w-[1400px] mx-auto">
          <Header
            onMenuClick={() => setSidebarOpen(true)}
            title={meta.title}
            subtitle={meta.subtitle}
          />

          {page === "Home" && <OverviewPage />}
          {page === "Users" && <UsersPage />}
          {page === "Settings" && <SettingsPage />}
          {page === "Analytics" && (
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Analytics dashboard coming soon.
              </p>
            </div>
          )}

          <p className="text-center text-xs sm:text-sm text-[var(--text-muted)] pb-4 pt-2">
            © 2026 Pulse Dashboard — Built with React &amp; Tailwind
          </p>
        </div>
      </main>
    </div>
  );
}
