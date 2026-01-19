import Sidebar from "../components/Sidebar";
import StatCard from "../components/cards";
import { LineChartBox, BarChartBox, PieChartBox } from "../components/Charts";
import { FaUsers, FaShoppingCart } from "react-icons/fa";
import { MdCurrencyRupee } from "react-icons/md";

export default function Dashboard() {
  return (
    <div className="flex bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <StatCard title="Users" value="1,200" icon={<FaUsers />} />
          <StatCard title="Revenue" value="₹45,000" icon={<MdCurrencyRupee />} />
          <StatCard title="Orders" value="320" icon={<FaShoppingCart />} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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