import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { apiRequest } from "../services/api";

function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "tenant" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      navigate("/login");
    } catch (requestError) {
      setError(requestError.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-lg ring-1 ring-slate-200">
      <h1 className="text-3xl font-bold text-slate-900">Register</h1>
      <p className="mt-2 text-slate-500">Create your profile to get started.</p>
      <form className="mt-8 space-y-5 text-left" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-400"
          name="name"
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-400"
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-400"
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <select
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-400"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="tenant">Tenant</option>
          <option value="owner">Owner</option>
        </select>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button className="w-full" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>
      <p className="mt-6 text-sm text-slate-500">
        Already have an account? <Link to="/login" className="font-semibold text-blue-600">Login</Link>
      </p>
    </div>
  );
}

export default RegisterPage;