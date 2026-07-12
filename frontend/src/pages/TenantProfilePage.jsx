import Button from "../components/Button";

function TenantProfilePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 text-left">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Tenant Profile</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Update your preferences</h1>
        <div className="mt-6 grid gap-4">
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Preferred Location" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Budget" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" type="date" />
        </div>
        <div className="mt-6">
          <Button>Save</Button>
        </div>
      </div>
    </div>
  );
}

export default TenantProfilePage;