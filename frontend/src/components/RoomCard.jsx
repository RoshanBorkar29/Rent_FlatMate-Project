import { Link } from "react-router-dom";
import CompatibilityBadge from "./CompatibilityBadge";
import Button from "./Button";

function RoomCard({ room }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
      <img src={room.image} alt={room.location} className="h-56 w-full object-cover" />
      <div className="space-y-4 p-5 text-left">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{room.location}</h3>
            <p className="text-sm text-slate-500">{room.roomType}</p>
          </div>
          <CompatibilityBadge score={room.compatibilityScore} />
        </div>
        <p className="text-xl font-bold text-slate-900">{room.rent}</p>
        <Link to={`/rooms/${room.id}`}>
          <Button className="w-full">View Details</Button>
        </Link>
      </div>
    </article>
  );
}

export default RoomCard;