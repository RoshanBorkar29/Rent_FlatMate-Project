import { Link } from "react-router-dom";
import Button from "../components/Button";
import DashboardCard from "../components/DashboardCard";
import RoomCard from "../components/RoomCard";
import Sidebar from "../components/Sidebar";
import { featuredRooms, recentActivity, tenantStats } from "../data/mockData";
import { getStoredUserName } from "../services/api";

function TenantDashboard() {
  const userName = getStoredUserName() || "there";

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px,1fr] lg:px-8">
      <Sidebar />
      <div className="space-y-6 text-left">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Tenant Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome back, {userName}</h1>
          <p className="mt-2 text-slate-600">Continue exploring rooms and compatible flatmates.</p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {tenantStats.map((item) => (
            <DashboardCard key={item.label} title={item.label} value={item.value} />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Saved Listings</h2>
              <Link to="/rooms" className="text-sm font-semibold text-blue-600">Browse more</Link>
            </div>
            <div className="mt-4 space-y-3">
              {featuredRooms.slice(0, 2).map((room) => (
                <div key={room.id} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3">
                  <img src={room.image} alt={room.location} className="h-16 w-16 rounded-2xl object-cover" />
                  <div>
                    <p className="font-medium text-slate-900">{room.location}</p>
                    <p className="text-sm text-slate-500">{room.rent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {recentActivity.map((item) => (
                <li key={item} className="rounded-2xl bg-slate-50 px-4 py-3">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Recommended Listings</h2>
            <Button variant="secondary">Refresh</Button>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default TenantDashboard;