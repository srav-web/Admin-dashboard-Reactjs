import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/cards";
import { LineChartBox, BarChartBox, PieChartBox } from "../components/Charts";
import { FaUsers, FaShoppingCart } from "react-icons/fa";
import { MdCurrencyRupee } from "react-icons/md";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--bg-app)]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="max-w-[1400px] mx-auto">
          <Header onMenuClick={() => setSidebarOpen(true)} />

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-5 sm:mb-6">
            <StatCard
              title="Total Users"
              value="1,200"
              icon={<FaUsers />}
              trend="8.2%"
              trendUp
              color="indigo"
            />
            <StatCard
              title="Revenue"
              value="₹45,000"
              icon={<MdCurrencyRupee />}
              trend="12.4%"
              trendUp
              color="emerald"
            />
            <StatCard
              title="Orders"
              value="320"
              icon={<FaShoppingCart />}
              trend="3.1%"
              trendUp={false}
              color="amber"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-5 sm:mb-6">
            <LineChartBox />
            <BarChartBox />
          </div>

          <div className="mb-6">
            <PieChartBox />
          </div>

          {/* Footer */}
          <p className="text-center text-xs sm:text-sm text-[var(--text-muted)] pb-4">
            © 2026 Pulse Dashboard — Built with React &amp; Tailwind
          </p>
        </div>
      </main>
    </div>
  );
}
