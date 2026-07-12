import Button from "../components/Button";
import FilterPanel from "../components/FilterPanel";
import RoomCard from "../components/RoomCard";
import SearchBar from "../components/SearchBar";
import { featuredRooms } from "../data/mockData";

function RoomListingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-left">
        <p className="text-sm uppercase tracking-[0.2em] text-blue-600">Room Listings</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Find your next room</h1>
        <div className="mt-6 space-y-4">
          <SearchBar />
          <FilterPanel />
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </section>
    </div>
  );
}

export default RoomListingsPage;