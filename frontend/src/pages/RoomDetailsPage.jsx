import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import CompatibilityBadge from "../components/CompatibilityBadge";
import { roomDetails } from "../data/mockData";

function RoomDetailsPage() {
  const { roomId } = useParams();
  const room = roomDetails.id.toString() === roomId ? roomDetails : roomDetails;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.4fr,0.9fr]">
        <section className="space-y-6 text-left">
          <img src={room.image} alt={room.title} className="h-[28rem] w-full rounded-[2rem] object-cover shadow-sm" />
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">{room.title}</h1>
                <p className="mt-2 text-slate-500">{room.location}</p>
              </div>
              <CompatibilityBadge score={room.compatibilityScore} />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Rent</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{room.rent}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Room Type</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{room.roomType}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Furnishing</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{room.furnishing}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Available Date</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{room.availableDate}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button>Interested</Button>
              <Link to="/chat">
                <Button variant="secondary">Chat</Button>
              </Link>
            </div>
          </div>
        </section>

        <aside className="space-y-6 text-left">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Owner Information</h2>
            <p className="mt-4 text-slate-600">{room.owner.name}</p>
            <p className="text-slate-600">{room.owner.phone}</p>
            <p className="text-slate-500">{room.owner.responseTime}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">AI Explanation</h2>
            <p className="mt-4 text-slate-600">{room.explanation}</p>
          </div>
          <div className="rounded-3xl bg-blue-600 p-6 text-white shadow-lg shadow-blue-200">
            <p className="text-sm uppercase tracking-[0.2em] text-blue-100">Match confidence</p>
            <p className="mt-3 text-3xl font-bold">{room.compatibilityScore}%</p>
            <p className="mt-2 text-blue-100">Highly aligned with your profile preferences.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default RoomDetailsPage;