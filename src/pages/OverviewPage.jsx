import StatCard from "../components/cards";
import { LineChartBox, BarChartBox, PieChartBox } from "../components/Charts";
import { FaUsers, FaShoppingCart } from "react-icons/fa";
import { MdCurrencyRupee } from "react-icons/md";

export default function OverviewPage() {
  return (
    <>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-5 sm:mb-6">
        <LineChartBox />
        <BarChartBox />
      </div>

      <div className="mb-6">
        <PieChartBox />
      </div>
    </>
  );
}
