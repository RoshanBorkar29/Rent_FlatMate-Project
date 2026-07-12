import Button from "../components/Button";
import DashboardCard from "../components/DashboardCard";
import { ownerStats } from "../data/mockData";

function OwnerDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6 text-left">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Owner Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">Manage your listings efficiently</h1>
            </div>
            <Button>Add Listing</Button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {ownerStats.map((item) => (
            <DashboardCard key={item.label} title={item.label} value={item.value} />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">My Listings</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Koramangala - 1BHK Private Room</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Powai - Studio Room</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Indiranagar - Shared Room</div>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Recent Messages</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Aarav asked for room availability.</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Priya requested a visit slot.</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">Sameer confirmed interest in the listing.</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default OwnerDashboard;