import { useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/cards";
import { LineChartBox, BarChartBox, PieChartBox } from "../components/Charts";
import { FaUsers, FaShoppingCart, FaBars } from "react-icons/fa";
import { MdCurrencyRupee } from "react-icons/md";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 p-4 sm:p-6 w-full">
        {/* Mobile top bar with hamburger */}
        <div className="flex items-center justify-between mb-4 md:hidden">
          <h1 className="text-lg font-bold text-gray-700">My Dashboard</h1>
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 bg-gray-800 text-white rounded-lg"
            aria-label="Open menu"
          >
            <FaBars />
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
          <StatCard title="Users" value="1,200" icon={<FaUsers />} />
          <StatCard title="Revenue" value="₹45,000" icon={<MdCurrencyRupee />} />
          <StatCard title="Orders" value="320" icon={<FaShoppingCart />} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <LineChartBox />
          <BarChartBox />
        </div>

        <PieChartBox />

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          © 2026 Dashboard | Built with React & Tailwind
        </p>
      </main>
    </div>
  );
}