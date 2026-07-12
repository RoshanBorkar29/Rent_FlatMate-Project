import Button from "../components/Button";

function OwnerListingFormPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 text-left">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Owner Listing Form</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Add a new room listing</h1>
        <div className="mt-6 grid gap-4">
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Location" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Rent" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Room Type" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Furnishing" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3" type="date" />
          <div className="rounded-2xl border-2 border-dashed border-slate-300 px-4 py-10 text-center text-slate-500">Image Upload Placeholder</div>
        </div>
        <div className="mt-6">
          <Button>Submit</Button>
        </div>
      </div>
    </div>
  );
}

export default OwnerListingFormPage;