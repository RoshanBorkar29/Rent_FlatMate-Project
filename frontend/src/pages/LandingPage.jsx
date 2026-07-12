import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Users } from "lucide-react";
import Button from "../components/Button";
import { featuredRooms } from "../data/mockData";
import CompatibilityBadge from "../components/CompatibilityBadge";
import { getStoredUserName, getStoredUserRole } from "../services/api";

const features = [
  { icon: Sparkles, title: "AI Matching", text: "Find rooms and flatmates that align with your lifestyle." },
  { icon: Users, title: "Compatible Flatmates", text: "Discover people with shared routines and preferences." },
  { icon: ShieldCheck, title: "Safe & Simple", text: "A clean, guided flow for students, tenants, and owners." },
];

function LandingPage() {
  const userName = getStoredUserName();
  const userRole = getStoredUserRole();
  const isAuthenticated = Boolean(userName);
  const dashboardLink = userRole === "owner" ? "/owner/dashboard" : "/tenant/dashboard";
  const dashboardLabel = userRole === "owner" ? "Owner Dashboard" : "Tenant Dashboard";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid items-center gap-10 rounded-[2rem] bg-gradient-to-br from-blue-50 via-white to-slate-50 p-6 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2 lg:p-10">
        <div className="max-w-xl text-left">
          <p className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">Modern room finding made easy</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">Rent & Flatmate Finder</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">Find the perfect room and compatible flatmate with AI-powered matching.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/rooms">
              <Button>Browse Rooms</Button>
            </Link>
            {!isAuthenticated ? (
              <Link to="/register">
                <Button variant="secondary">Get Started</Button>
              </Link>
            ) : (
              <Link to={dashboardLink}>
                <Button variant="secondary">{dashboardLabel}</Button>
              </Link>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.75rem] bg-white p-5 shadow-lg shadow-blue-100 ring-1 ring-slate-200 sm:translate-y-8">
            <img src={featuredRooms[0].image} alt="Featured room" className="h-56 w-full rounded-[1.5rem] object-cover" />
            <div className="mt-4 flex items-center justify-between gap-3 text-left">
              <div>
                <h2 className="text-lg font-semibold">Stylish room in Bengaluru</h2>
                <p className="text-sm text-slate-500">Starts from ₹18,000/month</p>
              </div>
              <CompatibilityBadge score={featuredRooms[0].compatibilityScore} />
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-lg">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-200">Smart matching</p>
              <p className="mt-3 text-2xl font-semibold">Match with rooms and flatmates faster.</p>
            </div>
            <div className="rounded-[1.75rem] bg-blue-600 p-6 text-white shadow-lg shadow-blue-200">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-100">Ready to start?</p>
              <p className="mt-3 text-2xl font-semibold">Post, browse, and connect in one place.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 text-left">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Features</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Built for a polished room-finding experience</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <Icon className="h-10 w-10 text-blue-600" />
                <h3 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-slate-600">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-[2rem] bg-slate-900 px-6 py-10 text-white shadow-lg lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Call to action</p>
            <h2 className="mt-2 text-3xl font-bold">Start your room search today</h2>
            <p className="mt-3 text-slate-300">Explore curated listings or set up your profile to get better recommendations.</p>
          </div>
          <Link to="/rooms" className="inline-flex items-center gap-2 text-sm font-semibold text-white">
            Explore now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;