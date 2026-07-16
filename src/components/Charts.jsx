import {
  AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

const INDIGO = "#4F46E5";
const EMERALD = "#10B981";
const AMBER = "#F59E0B";
const GRID = "#EEF0F4";
const MUTED = "#94A3B8";

const lineData = [
  { name: "Jan", users: 300 },
  { name: "Feb", users: 260 },
  { name: "Mar", users: 500 },
];

const barData = [
  { name: "Jan", revenue: 380 },
  { name: "Feb", revenue: 480 },
  { name: "Mar", revenue: 550 },
];

const orderStatusData = [
  { name: "Completed", value: 210, color: INDIGO },
  { name: "Pending", value: 74, color: AMBER },
  { name: "Cancelled", value: 36, color: EMERALD },
];

const totalOrders = orderStatusData.reduce((sum, d) => sum + d.value, 0);

function ChartTooltip({ active, payload, label, prefix = "" }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-[var(--ink)] text-white text-xs font-medium px-3 py-2 rounded-lg shadow-lg">
      <p className="text-slate-300 mb-0.5">{label}</p>
      <p className="font-display font-semibold">
        {prefix}
        {payload[0].value.toLocaleString("en-IN")}
      </p>
    </div>
  );
}

const axisTick = { fill: MUTED, fontSize: 12, fontFamily: "Inter" };

export function LineChartBox() {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h3 className="font-display font-semibold text-[var(--text-primary)]">Users Growth</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]">
          Last 3 months
        </span>
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={lineData} margin={{ left: -20, right: 8 }}>
          <defs>
            <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={INDIGO} stopOpacity={0.25} />
              <stop offset="100%" stopColor={INDIGO} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: GRID }} />
          <Area
            type="monotone"
            dataKey="users"
            stroke={INDIGO}
            strokeWidth={2.5}
            fill="url(#usersGradient)"
            dot={{ r: 4, fill: INDIGO, strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChartBox() {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h3 className="font-display font-semibold text-[var(--text-primary)]">Monthly Revenue</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
          Last 3 months
        </span>
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={barData} margin={{ left: -20, right: 8 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip prefix="₹" />} cursor={{ fill: "rgba(16,185,129,0.06)" }} />
          <Bar dataKey="revenue" fill={EMERALD} radius={[6, 6, 0, 0]} maxBarSize={44} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PieChartBox() {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 rounded-2xl">
      <h3 className="font-display font-semibold text-[var(--text-primary)] mb-4 sm:mb-5">
        Orders Distribution
      </h3>

      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
        <div className="relative w-full sm:w-auto flex justify-center">
          <ResponsiveContainer width={220} height={220}>
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="value"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                stroke="none"
              >
                {orderStatusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {totalOrders}
            </span>
            <span className="text-xs text-[var(--text-muted)]">Total orders</span>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col flex-wrap gap-3 sm:gap-3 justify-center w-full sm:w-auto">
          {orderStatusData.map((item) => (
            <div key={item.name} className="flex items-center gap-2.5 min-w-[8.5rem]">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: item.color }}
              />
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-medium text-[var(--text-primary)]">{item.name}</span>
                <span className="text-xs text-[var(--text-muted)]">
                  {Math.round((item.value / totalOrders) * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
