import { NavLink } from "react-router-dom";

const links = [
  { to: "/tenant/dashboard", label: "Dashboard" },
  { to: "/tenant/profile", label: "Profile" },
  { to: "/rooms", label: "Browse Rooms" },
  { to: "/chat", label: "Chat" },
];

function Sidebar() {
  return (
    <aside className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Navigation</p>
      <div className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;