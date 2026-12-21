
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Search, Users, Phone, Pencil, Trash2, X } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5006/api";

type Driver = {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  status: string;
};

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    licenseNumber: "",
    status: "Available",
  });

  async function loadDrivers() {
    try {
      setLoading(true);
      const response = await fetch(`${API}/drivers`);
      if (!response.ok) throw new Error("Unable to load drivers");
      const data = await response.json();
      setDrivers(Array.isArray(data) ? data : data.drivers || []);
      setError("");
    } catch {
      setError("Could not connect to the backend. Check that it is running on port 5006.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDrivers();
  }, []);

  function openAddForm() {
    setEditingId(null);
    setForm({ name: "", phone: "", licenseNumber: "", status: "Available" });
    setShowForm(true);
  }

  function openEditForm(driver: Driver) {
    setEditingId(driver.id);
    setForm({
      name: driver.name,
      phone: driver.phone,
      licenseNumber: driver.licenseNumber,
      status: driver.status,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const response = await fetch(
        editingId ? `${API}/drivers/${editingId}` : `${API}/drivers`,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not save driver");

      setShowForm(false);
      await loadDrivers();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  async function deleteDriver(id: string) {
    if (!confirm("Are you sure you want to delete this driver?")) return;
    try {
      const response = await fetch(`${API}/drivers/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not delete driver");
      await loadDrivers();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const filtered = drivers.filter((driver) =>
    `${driver.name} ${driver.phone} ${driver.licenseNumber} ${driver.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const available = drivers.filter((d) => d.status === "Available").length;
  const onDuty = drivers.filter((d) => d.status === "On Duty").length;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-cyan-400">ROUTESPHERE / FLEET OPERATIONS</p>
            <h1 className="mt-2 text-3xl font-bold">Driver Management</h1>
            <p className="mt-2 text-slate-400">Manage driver profiles, contact details and availability.</p>
          </div>
          <button onClick={openAddForm} className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
            <Plus size={18} /> Add Driver
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Drivers", value: drivers.length, icon: Users },
            { label: "Available", value: available, icon: Users },
            { label: "On Duty", value: onDuty, icon: Users },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span>{item.label}</span><item.icon size={20} className="text-cyan-400" />
              </div>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
          <Search size={19} className="text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search drivers by name, phone or license..." className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
        </div>

        {error && <p className="mb-4 rounded-xl border border-red-800 bg-red-950 p-4 text-red-300">{error}</p>}

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 p-5">
            <h2 className="text-lg font-semibold">Driver Directory</h2>
            <p className="mt-1 text-sm text-slate-400">{filtered.length} driver records</p>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-400">Loading drivers...</p>
          ) : filtered.length === 0 ? (
            <p className="p-8 text-center text-slate-400">No drivers found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/70 text-slate-400">
                  <tr>
                    <th className="p-4">Driver</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">License Number</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((driver) => (
                    <tr key={driver.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                      <td className="p-4 font-medium">{driver.name}</td>
                      <td className="p-4 text-slate-300"><span className="inline-flex items-center gap-2"><Phone size={15} />{driver.phone}</span></td>
                      <td className="p-4 text-slate-300">{driver.licenseNumber}</td>
                      <td className="p-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${driver.status === "Available" ? "bg-emerald-500/15 text-emerald-400" : driver.status === "On Duty" ? "bg-amber-500/15 text-amber-400" : "bg-slate-700 text-slate-300"}`}>
                          {driver.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button onClick={() => openEditForm(driver)} className="rounded-lg border border-slate-700 p-2 text-cyan-400 hover:bg-slate-800" title="Edit"><Pencil size={16} /></button>
                          <button onClick={() => deleteDriver(driver.id)} className="rounded-lg border border-slate-700 p-2 text-red-400 hover:bg-slate-800" title="Delete"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">{editingId ? "Edit Driver" : "Add New Driver"}</h2>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X /></button>
              </div>
              <div className="space-y-4">
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Driver name" className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400" />
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400" />
                <input required value={form.licenseNumber} onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })} placeholder="License number" className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400" />
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none">
                  <option>Available</option>
                  <option>On Duty</option>
                  <option>Unavailable</option>
                </select>
              </div>
              <button type="submit" className="mt-6 w-full rounded-xl bg-cyan-500 p-3 font-semibold text-slate-950 hover:bg-cyan-400">
                {editingId ? "Save Changes" : "Add Driver"}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
