import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import Button from "./Button";
import { clearAuthSession, getStoredUserName, getStoredUserRole } from "../services/api";

const navLinks = [
  { to: "/rooms", label: "Rooms" },
  { to: "/admin", label: "Admin" },
];

function Navbar() {
  const [userName, setUserName] = useState(getStoredUserName());
  const [userRole, setUserRole] = useState(getStoredUserRole());

  useEffect(() => {
    const syncAuthState = () => {
      setUserName(getStoredUserName());
      setUserRole(getStoredUserRole());
    };

    window.addEventListener("auth-change", syncAuthState);
    window.addEventListener("storage", syncAuthState);

    return () => {
      window.removeEventListener("auth-change", syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  const isAuthenticated = Boolean(userName);
  const dashboardLink = userRole === "owner" ? "/owner/dashboard" : "/tenant/dashboard";
  const dashboardLabel = userRole === "owner" ? "Owner Dashboard" : "Tenant Dashboard";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
            <Menu size={18} />
          </span>
          Rent & Flatmate Finder
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? "text-blue-600" : "text-slate-600 hover:text-slate-900"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <NavLink
              to={dashboardLink}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? "text-blue-600" : "text-slate-600 hover:text-slate-900"}`
              }
            >
              {dashboardLabel}
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                {userName}
              </span>
              <Button variant="secondary" onClick={clearAuthSession} type="button">
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <Button variant="secondary">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;