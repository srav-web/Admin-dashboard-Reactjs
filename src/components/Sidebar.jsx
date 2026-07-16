import { useState } from "react";
import { FaHome, FaChartBar, FaCog, FaTimes } from "react-icons/fa";
import { HiOutlineSquares2X2 } from "react-icons/hi2";

const MENU = [
  { label: "Home", icon: FaHome },
  { label: "Analytics", icon: FaChartBar },
  { label: "Settings", icon: FaCog },
];

export default function Sidebar({ isOpen, onClose }) {
  const [active, setActive] = useState("Home");

  return (
    <>
      {/* Backdrop (mobile/tablet only) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar / drawer */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-64 sm:w-72 lg:w-64
          bg-[var(--ink)] text-white
          flex flex-col
          z-50
          transform transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 sm:px-6 pt-6 pb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-indigo)] flex items-center justify-center">
              <HiOutlineSquares2X2 className="text-white text-lg" />
            </div>
            <span className="font-display font-semibold text-lg tracking-tight">Pulse</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-slate-400 hover:text-white p-1"
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 sm:px-4 mt-2">
          <p className="px-3 mb-2 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
            Menu
          </p>
          <ul className="space-y-1">
            {MENU.map(({ label, icon: Icon }) => {
              const isActive = active === label;
              return (
                <li key={label}>
                  <button
                    onClick={() => {
                      setActive(label);
                      onClose && onClose();
                    }}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                      transition-colors duration-150
                      ${isActive
                        ? "bg-[var(--accent-indigo)] text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"}
                    `}
                  >
                    <Icon className={isActive ? "text-white" : "text-slate-400"} />
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Profile footer */}
        <div className="p-3 sm:p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] font-display font-semibold flex items-center justify-center text-sm">
              S
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium text-white">Srav</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
