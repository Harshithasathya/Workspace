
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Truck, Package, Users, Search,
  CheckCircle, Clock, XCircle, RefreshCw
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5006/api";

type Assignment = {
  id: string;
  shipmentId: string;
  vehicleId: string;
  driverId: string;
  status: string;
};

type Shipment = {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
};

type Vehicle = {
  id: string;
  registrationNumber: string;
};

type Driver = {
  id: string;
  name: string;
};

export default function DispatchPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDispatchData() {
    try {
      setLoading(true);

      const responses = await Promise.all([
        fetch(`${API}/assignments`),
        fetch(`${API}/shipments`),
        fetch(`${API}/fleet`),
        fetch(`${API}/drivers`)
      ]);

      if (!responses.every((response) => response.ok)) {
        throw new Error("Failed to load dispatch data");
      }

      const [a, s, v, d] = await Promise.all(
        responses.map((response) => response.json())
      );

      setAssignments(Array.isArray(a) ? a : a.assignments || []);
      setShipments(Array.isArray(s) ? s : s.shipments || []);
      setVehicles(Array.isArray(v) ? v : v.vehicles || []);
      setDrivers(Array.isArray(d) ? d : d.drivers || []);
      setError("");
    } catch {
      setError("Unable to connect to the backend. Check port 5006.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDispatchData();
  }, []);

  async function updateDispatch(id: string, status: string) {
    try {
      const response = await fetch(`${API}/assignments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed");
      }

      await loadDispatchData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed");
    }
  }

  const findShipment = (id: string) => shipments.find((s) => s.id === id);
  const findVehicle = (id: string) => vehicles.find((v) => v.id === id);
  const findDriver = (id: string) => drivers.find((d) => d.id === id);

  const active = assignments.filter(
    (a) => !["Completed", "Cancelled"].includes(a.status)
  );

  const completed = assignments.filter((a) => a.status === "Completed");
  const cancelled = assignments.filter((a) => a.status === "Cancelled");

  const filtered = assignments.filter((a) => {
    const shipment = findShipment(a.shipmentId);
    const vehicle = findVehicle(a.vehicleId);
    const driver = findDriver(a.driverId);

    return `${a.id} ${a.shipmentId} ${shipment?.customerName || ""} ${vehicle?.registrationNumber || ""} ${driver?.name || ""} ${a.status}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">

        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-cyan-400">ROUTESPHERE / OPERATIONS</p>
            <h1 className="mt-2 text-3xl font-bold">Dispatch Control Center</h1>
            <p className="mt-2 text-slate-400">
              Monitor and manage active shipment dispatches.
            </p>
          </div>

          <button
            onClick={loadDispatchData}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 hover:bg-slate-800"
          >
            <RefreshCw size={17} /> Refresh
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Dispatches", value: assignments.length, icon: Package },
            { label: "Active Dispatches", value: active.length, icon: Truck },
            { label: "Completed", value: completed.length, icon: CheckCircle },
            { label: "Cancelled", value: cancelled.length, icon: XCircle }
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span>{item.label}</span>
                <item.icon size={21} className="text-cyan-400" />
              </div>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-7 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-4 flex items-center gap-3">
              <Truck className="text-cyan-400" />
              <h2 className="font-semibold">Fleet Dispatch Overview</h2>
            </div>
            <p className="text-3xl font-bold">{vehicles.length}</p>
            <p className="mt-1 text-sm text-slate-400">Registered vehicles</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-4 flex items-center gap-3">
              <Users className="text-cyan-400" />
              <h2 className="font-semibold">Driver Operations</h2>
            </div>
            <p className="text-3xl font-bold">{drivers.length}</p>
            <p className="mt-1 text-sm text-slate-400">Registered drivers</p>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
          <Search size={19} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dispatches..."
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
            <p className="mt-1 text-sm text-slate-400">
              {filtered.length} records available
            </p>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-400">Loading dispatch records...</p>
          ) : filtered.length === 0 ? (
            <p className="p-8 text-center text-slate-400">
              No dispatch records found. Create an assignment first.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/70 text-slate-400">
                  <tr>
                    <th className="p-4">Dispatch ID</th>
                    <th className="p-4">Shipment</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Vehicle</th>
                    <th className="p-4">Driver</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Manage</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((assignment) => {
                    const shipment = findShipment(assignment.shipmentId);
                    const vehicle = findVehicle(assignment.vehicleId);
                    const driver = findDriver(assignment.driverId);

                    return (
                      <tr key={assignment.id} className="border-t border-slate-800 hover:bg-slate-800/40">
                        <td className="p-4 font-semibold">{assignment.id}</td>

                        <td className="p-4">
                          <p className="font-medium">{shipment?.customerName || assignment.shipmentId}</p>
                          <p className="text-xs text-slate-400">{assignment.shipmentId}</p>
                        </td>

                        <td className="p-4 text-slate-300">
                          {shipment ? `${shipment.origin} → ${shipment.destination}` : "Route unavailable"}
                        </td>

                        <td className="p-4">{vehicle?.registrationNumber || assignment.vehicleId}</td>
                        <td className="p-4">{driver?.name || assignment.driverId}</td>

                        <td className="p-4">
                          <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-400">
                            {assignment.status}
                          </span>
                        </td>

                        <td className="p-4">
                          {["Completed", "Cancelled"].includes(assignment.status) ? (
                            <span className="text-xs text-slate-500">Closed</span>
                          ) : (
                            <select
                              value={assignment.status}
                              onChange={(e) => updateDispatch(assignment.id, e.target.value)}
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

        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-3 font-semibold">Dispatch Status Guide</h2>
          <div className="grid gap-3 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
            <p><Clock className="mr-2 inline text-amber-400" size={16} /> Assigned — Ready for dispatch</p>
            <p><Truck className="mr-2 inline text-cyan-400" size={16} /> In Transit — Shipment moving</p>
            <p><CheckCircle className="mr-2 inline text-emerald-400" size={16} /> Completed — Delivery finished</p>
            <p><XCircle className="mr-2 inline text-red-400" size={16} /> Cancelled — Dispatch stopped</p>
          </div>
        </div>

      </div>
    </main>
  );
}
