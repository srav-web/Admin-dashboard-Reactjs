import {
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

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

const pieData = [
  { name: "Jan", value: 300 },
  { name: "Feb", value: 200 },
  { name: "Mar", value: 100 },
];

const COLORS = ["#2563eb", "#14b8a6", "#93c5fd"];

export function LineChartBox() {
  return (
    <div className="bg-gradient-to-br from-white p-5 rounded-xl shadow border">
      <h3 className="font-semibold mb-3 text-gray-700">Users Growth</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={lineData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line dataKey="users" stroke="#4f46e5" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChartBox() {
  return (
    <div className="bg-gradient-to-br from-white to-emerald-50 p-5 rounded-xl shadow">
      <h3 className="font-semibold mb-3 text-gray-700">Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PieChartBox() {
  return (
    <div className="bg-gradient-to-br from-white to-indigo-50 p-5 rounded-xl shadow">
      <h3 className="font-semibold mb-3 text-gray-700">Orders Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={pieData} dataKey="value" outerRadius={80}>
            {pieData.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}