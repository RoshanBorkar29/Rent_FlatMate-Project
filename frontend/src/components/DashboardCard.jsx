function DashboardCard({ title, value, description }) {
  return (
    <div className="rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-slate-200">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
    </div>
  );
}

export default DashboardCard;