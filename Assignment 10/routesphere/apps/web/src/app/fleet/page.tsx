
"use client";

import { useEffect, useState } from "react";
import {
  Truck,
  Plus,
  Search,
  Trash2,
  RefreshCw,
  ArrowLeft,
  Pencil,
  X
} from "lucide-react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL;

type Vehicle = {
  id: string;
  registrationNumber: string;
  type: string;
  capacity: number;
  status: string;
};

const emptyForm = {
  registrationNumber: "",
  type: "Truck",
  capacity: "5000",
  status: "Available"
};

export default function FleetPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  async function loadVehicles() {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API}/fleet`);
      if (!response.ok) throw new Error("Could not load vehicles");

      const data = await response.json();
      setVehicles(data.vehicles || []);
    } catch {
      setError("Unable to connect to Fleet API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVehicles();
  }, []);

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
  }

  function openEditForm(vehicle: Vehicle) {
    setEditingId(vehicle.id);
    setForm({
      registrationNumber: vehicle.registrationNumber,
      type: vehicle.type,
      capacity: String(vehicle.capacity),
      status: vehicle.status
    });
    setShowForm(true);
    setError("");
  }

  async function saveVehicle(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        editingId ? `${API}/fleet/${editingId}` : `${API}/fleet`,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            capacity: Number(form.capacity)
          })
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to save vehicle");

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadVehicles();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  async function deleteVehicle(id: string) {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;

    try {
      const response = await fetch(`${API}/fleet/${id}`, {
        method: "DELETE"
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");

      await loadVehicles();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete vehicle");
    }
  }

  const filtered = vehicles.filter(vehicle =>
    `${vehicle.id} ${vehicle.registrationNumber} ${vehicle.type} ${vehicle.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const available = vehicles.filter(v => v.status === "Available").length;
  const onTrip = vehicles.filter(v => v.status === "On Trip").length;
  const maintenance = vehicles.filter(v => v.status === "Under Maintenance").length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-5 text-slate-800 md:p-9">
      <div className="mx-auto max-w-7xl">

        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-blue-600 hover:underline">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
              <Truck size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Fleet Management</h1>
              <p className="mt-1 text-sm text-slate-500">Manage your vehicles and fleet availability.</p>
            </div>
          </div>

          <button onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Add Vehicle
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={saveVehicle} className="mb-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">{editingId ? "Update Vehicle" : "Add New Vehicle"}</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <input required placeholder="Registration Number"
                value={form.registrationNumber}
                onChange={e => setForm({ ...form, registrationNumber: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              <select value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                className="rounded-xl border border-slate-200 bg-white p-3 text-sm">
                <option>Truck</option>
                <option>Van</option>
                <option>Container</option>
                <option>Mini Truck</option>
                <option>Trailer</option>
              </select>

              <input required type="number" min="1" placeholder="Capacity (kg)"
                value={form.capacity}
                onChange={e => setForm({ ...form, capacity: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              {editingId && (
                <select value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}
                  className="rounded-xl border border-slate-200 bg-white p-3 text-sm">
                  <option>Available</option>
                  <option>On Trip</option>
                  <option>Under Maintenance</option>
                </select>
              )}
            </div>

            <div className="mt-5 flex gap-3">
              <button type="submit" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">
                {editingId ? "Update Vehicle" : "Save Vehicle"}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Vehicles", value: vehicles.length, color: "text-slate-800" },
            { label: "Available", value: available, color: "text-emerald-600" },
            { label: "On Trip", value: onTrip, color: "text-blue-600" },
            { label: "Under Maintenance", value: maintenance, color: "text-amber-600" }
          ].map(item => (
            <div key={item.label} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{item.label}</p>
              <h2 className={`mt-2 text-3xl font-bold ${item.color}`}>
                {loading ? "..." : item.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-bold">Registered Vehicles</h2>

            <div className="flex gap-2">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
                <Search size={17} className="text-slate-400" />
                <input placeholder="Search vehicles..." value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full py-2 text-sm outline-none sm:w-48" />
              </div>
              <button onClick={loadVehicles} className="rounded-xl border border-slate-200 p-2.5" title="Refresh">
                <RefreshCw size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400">
                  <th className="px-3 py-4">Vehicle ID</th>
                  <th className="px-3 py-4">Registration</th>
                  <th className="px-3 py-4">Vehicle Type</th>
                  <th className="px-3 py-4">Capacity</th>
                  <th className="px-3 py-4">Status</th>
                  <th className="px-3 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(vehicle => (
                  <tr key={vehicle.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="px-3 py-4 font-semibold">{vehicle.id}</td>
                    <td className="px-3 py-4">{vehicle.registrationNumber}</td>
                    <td className="px-3 py-4">{vehicle.type}</td>
                    <td className="px-3 py-4">{vehicle.capacity} kg</td>
                    <td className="px-3 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        vehicle.status === "Available"
                          ? "bg-emerald-50 text-emerald-700"
                          : vehicle.status === "On Trip"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {vehicle.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEditForm(vehicle)}
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50" title="Edit">
                          <Pencil size={17} />
                        </button>
                        <button onClick={() => deleteVehicle(vehicle.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50" title="Delete">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && filtered.length === 0 && (
                  <tr><td colSpan={6} className="py-10 text-center text-slate-400">No vehicles found.</td></tr>
                )}
                {loading && (
                  <tr><td colSpan={6} className="py-10 text-center text-slate-400">Loading vehicles...</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">RouteSphere Fleet Management © 2026</p>
      </div>
    </div>
  );
}
