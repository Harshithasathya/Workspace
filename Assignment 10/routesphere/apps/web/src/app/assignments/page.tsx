
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Plus, Truck, Users, Package, Search, X,
  CheckCircle, Clock, XCircle
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5006/api";

type Shipment = {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  status: string;
  weight: number;
};

type Vehicle = {
  id: string;
  registrationNumber: string;
  type: string;
  capacity: number;
  status: string;
};

type Driver = {
  id: string;
  name: string;
  status: string;
};

type Assignment = {
  id: string;
  shipmentId: string;
  vehicleId: string;
  driverId: string;
  status: string;
  createdAt?: string;
};

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    shipmentId: "",
    vehicleId: "",
    driverId: "",
  });

  async function loadData() {
    try {
      setLoading(true);
      const [a, s, v, d] = await Promise.all([
        fetch(`${API}/assignments`),
        fetch(`${API}/shipments`),
        fetch(`${API}/fleet`),
        fetch(`${API}/drivers`),
      ]);

      if (![a, s, v, d].every((r) => r.ok)) {
        throw new Error("Unable to load dispatch information.");
      }

      const [ad, sd, vd, dd] = await Promise.all([
        a.json(), s.json(), v.json(), d.json(),
      ]);

      setAssignments(Array.isArray(ad) ? ad : ad.assignments || []);
      setShipments(Array.isArray(sd) ? sd : sd.shipments || []);
      setVehicles(Array.isArray(vd) ? vd : vd.vehicles || []);
      setDrivers(Array.isArray(dd) ? dd : dd.drivers || []);
      setError("");
    } catch {
      setError("Could not load data. Make sure the backend is running on port 5006.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createAssignment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/assignments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to create assignment.");
      }

      setShowForm(false);
      setForm({ shipmentId: "", vehicleId: "", driverId: "" });
      await loadData();
      alert("Shipment assigned successfully!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      const response = await fetch(`${API}/assignments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to update assignment.");
      }

      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const getShipment = (id: string) => shipments.find((s) => s.id === id);
  const getVehicle = (id: string) => vehicles.find((v) => v.id === id);
  const getDriver = (id: string) => drivers.find((d) => d.id === id);

  const filtered = assignments.filter((a) => {
    const shipment = getShipment(a.shipmentId);
    const vehicle = getVehicle(a.vehicleId);
    const driver = getDriver(a.driverId);

    return `${a.id} ${a.status} ${shipment?.customerName || ""} ${vehicle?.registrationNumber || ""} ${driver?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  const availableShipments = shipments.filter(
    (s) => s.status === "Pending"
  );
  const availableVehicles = vehicles.filter(
    (v) => v.status === "Available"
  );
  const availableDrivers = drivers.filter(
    (d) => d.status === "Available"
  );

  const activeCount = assignments.filter(
    (a) => !["Completed", "Cancelled"].includes(a.status)
  ).length;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-cyan-400">ROUTESPHERE / OPERATIONS</p>
            <h1 className="mt-2 text-3xl font-bold">Assignments & Dispatch</h1>
            <p className="mt-2 text-slate-400">Assign shipments, drivers and vehicles for delivery.</p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Plus size={18} /> New Assignment
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-4">
          {[
            { label: "Total Assignments", value: assignments.length, icon: Package },
            { label: "Active Dispatches", value: activeCount, icon: Truck },
            { label: "Available Vehicles", value: availableVehicles.length, icon: Truck },
            { label: "Available Drivers", value: availableDrivers.length, icon: Users },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span>{item.label}</span>
                <item.icon size={20} className="text-cyan-400" />
              </div>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
          <Search size={19} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
          />
        </div>

        {error && (
          <p className="mb-4 rounded-xl border border-red-800 bg-red-950 p-4 text-red-300">
            {error}
          </p>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 p-5">
            <h2 className="text-lg font-semibold">Dispatch Records</h2>
            <p className="mt-1 text-sm text-slate-400">{filtered.length} assignments</p>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-400">Loading assignments...</p>
          ) : filtered.length === 0 ? (
            <p className="p-8 text-center text-slate-400">No assignments found. Create your first dispatch.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/70 text-slate-400">
                  <tr>
                    <th className="p-4">Assignment</th>
                    <th className="p-4">Shipment</th>
                    <th className="p-4">Vehicle</th>
                    <th className="p-4">Driver</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => {
                    const shipment = getShipment(a.shipmentId);
                    const vehicle = getVehicle(a.vehicleId);
                    const driver = getDriver(a.driverId);

                    return (
                      <tr key={a.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                        <td className="p-4 font-semibold">{a.id}</td>
                        <td className="p-4">
                          <p className="font-medium">{shipment?.id || a.shipmentId}</p>
                          <p className="text-xs text-slate-400">{shipment?.customerName || "Shipment"}</p>
                        </td>
                        <td className="p-4 text-slate-300">{vehicle?.registrationNumber || a.vehicleId}</td>
                        <td className="p-4 text-slate-300">{driver?.name || a.driverId}</td>
                        <td className="p-4">
                          <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-400">
                            {a.status}
                          </span>
                        </td>
                        <td className="p-4">
                          {["Completed", "Cancelled"].includes(a.status) ? (
                            <span className="text-xs text-slate-500">Closed</span>
                          ) : (
                            <select
                              value={a.status}
                              onChange={(e) => updateStatus(a.id, e.target.value)}
                              className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-xs outline-none"
                            >
                              <option value="Assigned">Assigned</option>
                              <option value="In Transit">In Transit</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <form onSubmit={createAssignment} className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Create Dispatch</h2>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                <label className="block text-sm text-slate-300">
                  Select Shipment
                  <select
                    required
                    value={form.shipmentId}
                    onChange={(e) => setForm({ ...form, shipmentId: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                  >
                    <option value="">Choose a pending shipment</option>
                    {availableShipments.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.id} - {s.customerName} ({s.origin} to {s.destination})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm text-slate-300">
                  Select Vehicle
                  <select
                    required
                    value={form.vehicleId}
                    onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                  >
                    <option value="">Choose an available vehicle</option>
                    {availableVehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.registrationNumber} - {v.type} (Capacity: {v.capacity} kg)
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm text-slate-300">
                  Select Driver
                  <select
                    required
                    value={form.driverId}
                    onChange={(e) => setForm({ ...form, driverId: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                  >
                    <option value="">Choose an available driver</option>
                    {availableDrivers.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {availableShipments.length === 0 && (
                <p className="mt-3 text-sm text-amber-400">No pending shipments are currently available.</p>
              )}

              <button
                type="submit"
                disabled={!availableShipments.length || !availableVehicles.length || !availableDrivers.length}
                className="mt-6 w-full rounded-xl bg-cyan-500 p-3 font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Confirm Assignment
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
