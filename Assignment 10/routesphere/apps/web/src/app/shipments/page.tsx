
"use client";

import { useEffect, useState } from "react";
import { Package, Plus, Search, Trash2, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL;

type Shipment = {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  status: string;
  priority: string;
  weight: number;
};

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    origin: "",
    destination: "",
    priority: "Normal",
    weight: "100"
  });

  async function loadShipments() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API}/shipments`);
      if (!response.ok) throw new Error("Could not load shipments");

      const data = await response.json();
      setShipments(data.shipments || []);
    } catch {
      setError("Unable to connect to the shipment API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadShipments();
  }, []);

  async function addShipment(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API}/shipments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          weight: Number(form.weight)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add shipment");
      }

      setShowForm(false);
      setForm({
        customerName: "",
        origin: "",
        destination: "",
        priority: "Normal",
        weight: "100"
      });

      await loadShipments();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  async function deleteShipment(id: string) {
    if (!window.confirm("Are you sure you want to delete this shipment?")) return;

    try {
      const response = await fetch(`${API}/shipments/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");

      await loadShipments();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete shipment");
    }
  }

  const filtered = shipments.filter((shipment) =>
    `${shipment.id} ${shipment.customerName} ${shipment.origin} ${shipment.destination}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-5 text-slate-800 md:p-9">

      <div className="mx-auto max-w-7xl">

        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-blue-600 hover:underline">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Package size={25} />
              </div>
              <h1 className="text-2xl font-bold">Shipment Management</h1>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Create, search and manage all your shipments.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Shipment
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={addShipment} className="mb-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold">Create New Shipment</h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <input required placeholder="Customer Name" value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              <input required placeholder="Origin City" value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              <input required placeholder="Destination City" value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              <input required type="number" min="1" placeholder="Weight (kg)" value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className="rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500" />

              <select value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-blue-500">
                <option value="Normal">Normal Priority</option>
                <option value="High">High Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>

            <div className="mt-5 flex gap-3">
              <button type="submit" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Save Shipment
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Shipments</p>
            <h2 className="mt-2 text-3xl font-bold">{shipments.length}</h2>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">In Transit</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {shipments.filter(s => s.status === "In Transit").length}
            </h2>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Delivered</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {shipments.filter(s => s.status === "Delivered").length}
            </h2>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-bold">All Shipments</h2>

            <div className="flex gap-2">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
                <Search size={17} className="text-slate-400" />
                <input placeholder="Search shipments..." value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full py-2 text-sm outline-none sm:w-48" />
              </div>

              <button onClick={loadShipments} className="rounded-xl border border-slate-200 p-2.5 hover:bg-slate-50" title="Refresh">
                <RefreshCw size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400">
                  <th className="px-3 py-4">Shipment ID</th>
                  <th className="px-3 py-4">Customer</th>
                  <th className="px-3 py-4">Origin</th>
                  <th className="px-3 py-4">Destination</th>
                  <th className="px-3 py-4">Weight</th>
                  <th className="px-3 py-4">Priority</th>
                  <th className="px-3 py-4">Status</th>
                  <th className="px-3 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((shipment) => (
                  <tr key={shipment.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="px-3 py-4 font-semibold">{shipment.id}</td>
                    <td className="px-3 py-4">{shipment.customerName}</td>
                    <td className="px-3 py-4">{shipment.origin}</td>
                    <td className="px-3 py-4">{shipment.destination}</td>
                    <td className="px-3 py-4">{shipment.weight} kg</td>
                    <td className="px-3 py-4">{shipment.priority}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <button onClick={() => deleteShipment(shipment.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50" title="Delete shipment">
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-400">
                      No shipments found.
                    </td>
                  </tr>
                )}

                {loading && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-400">
                      Loading shipments...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          RouteSphere Shipment Management © 2026
        </p>
      </div>
    </div>
  );
}
