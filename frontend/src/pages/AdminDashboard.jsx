import DashboardCard from "../components/DashboardCard";
import { adminStats } from "../data/mockData";

function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-left">
      <div className="space-y-6">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Admin Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Platform overview</h1>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {adminStats.map((item) => (
            <DashboardCard key={item.label} title={item.label} value={item.value} />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Users</h2>
            <table className="mt-4 w-full text-sm">
              <thead className="text-left text-slate-500">
                <tr>
                  <th className="py-3">Name</th>
                  <th className="py-3">Role</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-t border-slate-200">
                  <td className="py-3">Aarav</td>
                  <td>Tenant</td>
                  <td>Active</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="py-3">Rahul</td>
                  <td>Owner</td>
                  <td>Active</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Listings</h2>
            <table className="mt-4 w-full text-sm">
              <thead className="text-left text-slate-500">
                <tr>
                  <th className="py-3">Location</th>
                  <th className="py-3">Rent</th>
                  <th className="py-3">Type</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-t border-slate-200">
                  <td className="py-3">Koramangala</td>
                  <td>₹18,000</td>
                  <td>Private</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="py-3">Powai</td>
                  <td>₹22,000</td>
                  <td>Studio</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;