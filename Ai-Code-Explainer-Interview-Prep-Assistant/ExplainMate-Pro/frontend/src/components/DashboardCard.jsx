function DashboardCard({ title, value, color }) {
  return (
    <div
      className="rounded-2xl p-6 shadow-xl"
      style={{ backgroundColor: color }}
    >
      <h3 className="text-white text-lg">{title}</h3>
      <h1 className="text-white text-4xl font-bold mt-3">{value}</h1>
    </div>
  );
}

export default DashboardCard;