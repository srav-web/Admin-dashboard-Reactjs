const COLOR_MAP = {
  indigo: { bg: "var(--accent-indigo-soft)", fg: "var(--accent-indigo)" },
  emerald: { bg: "var(--accent-emerald-soft)", fg: "var(--accent-emerald)" },
  amber: { bg: "var(--accent-amber-soft)", fg: "var(--accent-amber)" },
};

export default function StatCard({ title, value, icon, trend, trendUp = true, color = "indigo" }) {
  const c = COLOR_MAP[color] || COLOR_MAP.indigo;

  return (
    <div
      className="
        bg-[var(--surface)] border border-[var(--border)]
        rounded-2xl p-5 sm:p-6
        flex flex-col gap-4 sm:gap-5
        transition-shadow duration-200 hover:shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)]
      "
    >
      <div className="flex items-start justify-between">
        <div
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-lg sm:text-xl"
          style={{ background: c.bg, color: c.fg }}
        >
          {icon}
        </div>

        {trend && (
          <span
            className={`
              inline-flex items-center gap-1 text-xs font-semibold
              px-2 py-1 rounded-full
              ${trendUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}
            `}
          >
            {trendUp ? "↑" : "↓"} {trend}
          </span>
        )}
      </div>

      <div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-1">{title}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
          {value}
        </h2>
      </div>
    </div>
  );
}
