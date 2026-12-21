
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, MapPin, Package, Clock, Plus,
  RefreshCw, Search, X, Truck
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5006/api";

type Shipment = {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  status: string;
};

type TrackingEvent = {
  id: string;
  shipmentId: string;
  location: string;
  status: string;
  description: string;
  timestamp: string;
};

export default function TrackingPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [search, setSearch] = useState("");
  const [selectedShipment, setSelectedShipment] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    shipmentId: "",
    location: "",
    status: "In Transit",
    description: "",
  });

  async function loadTracking() {
    try {
      setLoading(true);
      const [shipmentResponse, eventResponse] = await Promise.all([
        fetch(`${API}/shipments`),
        fetch(`${API}/tracking`),
      ]);

      if (!shipmentResponse.ok || !eventResponse.ok) {
        throw new Error("Unable to load tracking data");
      }

      const shipmentData = await shipmentResponse.json();
      const eventData = await eventResponse.json();

      setShipments(
        Array.isArray(shipmentData) ? shipmentData : shipmentData.shipments || []
      );
      setEvents(
        Array.isArray(eventData) ? eventData : eventData.events || []
      );
      setError("");
    } catch {
      setError("Could not load tracking data. Check the backend connection.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTracking();
  }, []);

  async function addTrackingEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/tracking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not add tracking event");
      }

      setShowForm(false);
      setForm({
        shipmentId: "",
        location: "",
        status: "In Transit",
        description: "",
      });
      await loadTracking();
      alert("Tracking event added successfully!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const filteredShipments = shipments.filter((shipment) =>
    `${shipment.id} ${shipment.customerName} ${shipment.origin} ${shipment.destination} ${shipment.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const selectedEvents = events
    .filter((event) => event.shipmentId === selectedShipment)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

  const selected = shipments.find((s) => s.id === selectedShipment);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">

        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-cyan-400">ROUTESPHERE / TRACKING</p>
            <h1 className="mt-2 text-3xl font-bold">Live Shipment Tracking</h1>
            <p className="mt-2 text-slate-400">
              View shipment progress and record location updates.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadTracking}
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 hover:bg-slate-800"
            >
              <RefreshCw size={17} /> Refresh
            </button>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              <Plus size={18} /> Add Update
            </button>
          </div>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Shipments", value: shipments.length, icon: Package },
            { label: "Tracking Events", value: events.length, icon: MapPin },
            { label: "In Transit", value: shipments.filter((s) => s.status === "In Transit").length, icon: Truck },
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

        {error && (
          <p className="mb-4 rounded-xl border border-red-800 bg-red-950 p-4 text-red-300">
            {error}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">

          <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <div className="border-b border-slate-800 p-5">
              <h2 className="font-semibold">Shipment Directory</h2>
              <p className="mt-1 text-sm text-slate-400">Select a shipment to view its timeline.</p>
            </div>

            <div className="flex items-center gap-3 border-b border-slate-800 p-4">
              <Search size={18} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search shipments..."
                className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
              />
            </div>

            {loading ? (
              <p className="p-8 text-center text-slate-400">Loading shipments...</p>
            ) : filteredShipments.length === 0 ? (
              <p className="p-8 text-center text-slate-400">No shipments found.</p>
            ) : (
              <div className="max-h-[520px] overflow-y-auto">
                {filteredShipments.map((shipment) => (
                  <button
                    key={shipment.id}
                    onClick={() => setSelectedShipment(shipment.id)}
                    className={`w-full border-b border-slate-800 p-5 text-left transition hover:bg-slate-800/70 ${
                      selectedShipment === shipment.id ? "bg-cyan-500/10" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{shipment.id}</p>
                        <p className="mt-1 text-sm text-slate-400">{shipment.customerName}</p>
                      </div>
                      <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-400">
                        {shipment.status}
                      </span>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                      <MapPin size={15} className="text-cyan-400" />
                      {shipment.origin} → {shipment.destination}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-semibold">Tracking Timeline</h2>

            {!selectedShipment ? (
              <div className="flex min-h-72 flex-col items-center justify-center text-center text-slate-400">
                <MapPin size={40} className="mb-3 text-slate-600" />
                <p>Select a shipment to view tracking events.</p>
              </div>
            ) : (
              <>
                <div className="my-5 rounded-xl border border-slate-700 bg-slate-800 p-4">
                  <p className="font-semibold">{selected?.id}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {selected?.origin} → {selected?.destination}
                  </p>
                  <p className="mt-2 text-sm text-cyan-400">{selected?.status}</p>
                </div>

                {selectedEvents.length === 0 ? (
                  <p className="py-10 text-center text-slate-400">
                    No tracking events recorded for this shipment yet.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {selectedEvents.map((event) => (
                      <div key={event.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span className="rounded-full bg-cyan-500/15 p-2 text-cyan-400">
                            <MapPin size={17} />
                          </span>
                          <span className="mt-2 h-full w-px bg-slate-700" />
                        </div>
                        <div className="pb-4">
                          <p className="font-semibold">{event.status}</p>
                          <p className="mt-1 text-sm text-cyan-400">{event.location}</p>
                          <p className="mt-1 text-sm text-slate-400">{event.description}</p>
                          <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                            <Clock size={13} />
                            {new Date(event.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <form onSubmit={addTrackingEvent} className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Add Tracking Update</h2>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                <select
                  required
                  value={form.shipmentId}
                  onChange={(e) => setForm({ ...form, shipmentId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
                >
                  <option value="">Select shipment</option>
                  {shipments.map((s) => (
                    <option key={s.id} value={s.id}>{s.id} - {s.customerName}</option>
                  ))}
                </select>

                <input
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Current location"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none"
                />

                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
                >
                  <option>In Transit</option>
                  <option>Picked Up</option>
                  <option>At Warehouse</option>
                  <option>Out for Delivery</option>
                  <option>Delivered</option>
                  <option>Delayed</option>
                </select>

                <textarea
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the tracking update"
                  rows={3}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 outline-none"
                />
              </div>

              <button type="submit" className="mt-6 w-full rounded-xl bg-cyan-500 p-3 font-semibold text-slate-950 hover:bg-cyan-400">
                Save Tracking Update
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
