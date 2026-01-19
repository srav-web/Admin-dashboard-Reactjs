export default function StatCard({ title, value, icon }) {
  return (
    <div className="
      bg-gradient-to-r from-indigo-500 to-blue-500
      text-white
      rounded-xl
      shadow-lg
      p-5
      flex items-center gap-4
    ">
      <div className="text-3xl opacity-90">{icon}</div>

      <div>
        <p className="text-sm opacity-80">{title}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
      </div>
    </div>
  );
}