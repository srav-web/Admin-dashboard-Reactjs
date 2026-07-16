import { useState } from "react";
import { FaSearch, FaPlus, FaEllipsisV } from "react-icons/fa";

const USERS = [
  { name: "Ananya Rao", email: "ananya.rao@mail.com", role: "Admin", status: "Active", joined: "12 Jan 2026" },
  { name: "Vikram Shah", email: "vikram.shah@mail.com", role: "Editor", status: "Active", joined: "03 Feb 2026" },
  { name: "Priya Menon", email: "priya.menon@mail.com", role: "Viewer", status: "Inactive", joined: "18 Feb 2026" },
  { name: "Rohit Verma", email: "rohit.verma@mail.com", role: "Editor", status: "Active", joined: "27 Feb 2026" },
  { name: "Sana Sheikh", email: "sana.sheikh@mail.com", role: "Viewer", status: "Pending", joined: "05 Mar 2026" },
  { name: "Karthik Iyer", email: "karthik.iyer@mail.com", role: "Admin", status: "Active", joined: "14 Mar 2026" },
];

const STATUS_STYLES = {
  Active: "bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]",
  Inactive: "bg-slate-100 text-slate-500",
  Pending: "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]",
};

function initials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("");
}

export default function UsersPage() {
  const [query, setQuery] = useState("");

  const filtered = USERS.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="font-display font-semibold text-[var(--text-primary)]">Team Members</h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{USERS.length} total users</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-none">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--bg-app)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-indigo)]/30"
            />
          </div>
          <button className="shrink-0 flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-[var(--accent-indigo)] text-white text-sm font-medium">
            <FaPlus className="text-xs" />
            <span className="hidden sm:inline">Add User</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto -mx-5 sm:mx-0 px-5 sm:px-0">
        <table className="w-full min-w-[640px] text-sm border-collapse">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <th className="pb-3 font-medium">User</th>
              <th className="pb-3 font-medium">Role</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Joined</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.email} className="border-t border-[var(--border)]">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] font-display font-semibold text-xs flex items-center justify-center shrink-0">
                      {initials(u.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-[var(--text-primary)] truncate">{u.name}</p>
                      <p className="text-xs text-[var(--text-muted)] truncate">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-[var(--text-primary)]">{u.role}</td>
                <td className="py-3 pr-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[u.status]}`}>
                    {u.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-[var(--text-muted)]">{u.joined}</td>
                <td className="py-3 text-right">
                  <button className="text-slate-400 hover:text-[var(--text-primary)] p-1">
                    <FaEllipsisV className="text-xs" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-[var(--text-muted)] py-8">
          No users match "{query}".
        </p>
      )}
    </div>
  );
}
