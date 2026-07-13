import { useState } from "react";

export default function Sidebar({ isOpen, onClose }) {
  const [active, setActive] = useState("Analytics");

  const menu = ["Home", "Analytics", "Settings"];

  return (
    <>
      {/* Backdrop (mobile only, shown when drawer is open) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar / drawer */}
      <div
        className={`
          fixed md:static top-0 left-0 h-full md:min-h-screen w-64 bg-gray-800 text-white p-5 z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        `}
      >
        <h1 className="text-xl font-bold mb-6">My Dashboard</h1>

        <ul className="space-y-3">
          {menu.map(item => (
            <li
              key={item}
              onClick={() => {
                setActive(item);
                onClose && onClose();
              }}
              className={`cursor-pointer p-2 rounded
                ${active === item ? "bg-gray-700" : "hover:bg-gray-700"}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}