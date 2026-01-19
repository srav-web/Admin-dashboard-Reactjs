import { useState } from "react";

export default function Sidebar() {
  const [active, setActive] = useState("Analytics");

  const menu = ["Home", "Analytics", "Settings"];

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-5">
      <h1 className="text-xl font-bold mb-6">My Dashboard</h1>

      <ul className="space-y-3">
        {menu.map(item => (
          <li
            key={item}
            onClick={() => setActive(item)}
            className={`cursor-pointer p-2 rounded
              ${active === item ? "bg-gray-700" : "hover:bg-gray-700"}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}