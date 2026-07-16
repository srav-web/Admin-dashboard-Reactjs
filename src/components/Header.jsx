import { FaBars, FaRegBell } from "react-icons/fa";

const today = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export default function Header({ onMenuClick, title = "Overview", subtitle }) {
  return (
    <header className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden shrink-0 p-2 rounded-lg bg-white border border-[var(--border)] text-[var(--text-primary)] shadow-sm"
          aria-label="Open menu"
        >
          <FaBars />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] tracking-tight truncate">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] truncate">{subtitle || today}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          className="relative p-2.5 rounded-full bg-white border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] shadow-sm"
          aria-label="Notifications"
        >
          <FaRegBell />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]" />
        </button>
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--accent-indigo)] text-white font-display font-semibold flex items-center justify-center text-sm">
          S
        </div>
      </div>
    </header>
  );
}
