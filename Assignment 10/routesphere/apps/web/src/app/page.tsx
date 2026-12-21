
"use client";

import { useEffect, useState } from "react";
import {
  Truck,
  Package,
  Users,
  MapPin,
  LayoutDashboard,
  Route,
  ClipboardList,
  Bell,
  Settings,
  Search,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Menu,
  X
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL;

type Shipment = {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  status: string;
  priority: string;
};

type Vehicle = {
  id: string;
  registrationNumber: string;
  type: string;
  status: string;
};

type Driver = {
  id: string;
  name: string;
  status: string;
};

export default function Dashboard() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [shipmentRes, fleetRes, driverRes] = await Promise.all([
          fetch(`${API}/shipments`),
          fetch(`${API}/fleet`),
          fetch(`${API}/drivers`)
        ]);

        if (!shipmentRes.ok || !fleetRes.ok || !driverRes.ok) {
          throw new Error("Unable to load dashboard information");
        }

        const shipmentData = await shipmentRes.json();
        const fleetData = await fleetRes.json();
        const driverData = await driverRes.json();

        setShipments(shipmentData.shipments || []);
        setVehicles(fleetData.vehicles || []);
        setDrivers(driverData.drivers || []);
      } catch {
        setError("Cannot connect to the backend. Please check whether the API server is running.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const stats = [
    {
      title: "Total Shipments",
      value: shipments.length,
      icon: Package,
      color: "#2563eb",
      bg: "#eff6ff"
    },
    {
      title: "Active Vehicles",
      value: vehicles.filter(v => v.status === "On Trip").length,
      icon: Truck,
      color: "#7c3aed",
      bg: "#f5f3ff"
    },
    {
      title: "Available Drivers",
      value: drivers.filter(d => d.status === "Available").length,
      icon: Users,
      color: "#059669",
      bg: "#ecfdf5"
    },
    {
      title: "In Transit",
      value: shipments.filter(s => s.status === "In Transit").length,
      icon: MapPin,
      color: "#d97706",
      bg: "#fffbeb"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className={`${mobileMenu ? "fixed inset-y-0 left-0 z-50 flex" : "hidden"} w-64 flex-col bg-[#101c36] text-white md:flex`}>

          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-2">
                <Truck size={23} />
              </div>
              <div>
                <h1 className="text-xl font-bold">RouteSphere</h1>
                <p className="text-xs text-slate-400">Logistics Platform</p>
              </div>
            </div>
            <button className="md:hidden" onClick={() => setMobileMenu(false)}>
              <X size={22} />
            </button>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Workspace
            </p>

            <nav className="space-y-2">
              <a href="/" className="flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold">
                <LayoutDashboard size={19} /> Dashboard
              </a>
              <a href="/shipments" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Package size={19} /> Shipments
              </a>
              <a href="/fleet" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Truck size={19} /> Fleet Management
              </a>
              <a href="/drivers" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Users size={19} /> Drivers
              </a>
              <a href="/assignments" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <ClipboardList size={19} /> Dispatch
              </a>
              <a href="/routes" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Route size={19} /> Route Planning
              </a>
            </nav>

            <p className="mb-3 mt-9 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              System
            </p>

            <nav className="space-y-2">
              <a href="/tracking" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <MapPin size={19} /> Live Tracking
              </a>
              <a href="/notifications" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Bell size={19} /> Notifications
              </a>
              <a href="/settings" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
                <Settings size={19} /> Settings
              </a>
            </nav>
          </div>

          <div className="mt-auto border-t border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
                A
              </div>
              <div>
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-slate-400">Fleet Manager</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-9">
            <div className="flex items-center gap-3">
              <button className="md:hidden" onClick={() => setMobileMenu(true)}>
                <Menu size={23} />
              </button>
              <div>
                <h2 className="text-lg font-bold md:text-xl">Dashboard Overview</h2>
                <p className="hidden text-xs text-slate-500 sm:block">Welcome back! Here is your logistics summary.</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
                <Search size={16} className="text-slate-400" />
                <input placeholder="Search..." className="w-28 bg-transparent text-sm outline-none md:w-40" />
              </div>
              <button className="relative rounded-xl border border-slate-200 p-2.5">
                <Bell size={19} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 sm:flex">
                A
              </div>
            </div>
          </header>

          <div className="space-y-7 p-5 md:p-9">

            {/* Welcome */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold">Welcome to RouteSphere</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor shipments, manage your fleet and track deliveries.
                </p>
              </div>
              <a href="/shipments" className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
                View Shipments <ArrowUpRight size={17} />
              </a>
            </section>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Statistics */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">{stat.title}</p>
                        <h3 className="mt-3 text-3xl font-bold">
                          {loading ? "..." : stat.value}
                        </h3>
                      </div>
                      <div className="rounded-xl p-3" style={{ backgroundColor: stat.bg, color: stat.color }}>
                        <Icon size={24} />
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-slate-400">Live API summary</p>
                  </div>
                );
              })}
            </section>

            {/* Shipment and Fleet panels */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Recent Shipments</h3>
                    <p className="mt-1 text-xs text-slate-500">Latest shipment activity</p>
                  </div>
                  <a href="/shipments" className="text-sm font-semibold text-blue-600">View all</a>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 text-xs text-slate-400">
                        <th className="pb-4 font-medium">Shipment</th>
                        <th className="pb-4 font-medium">Customer</th>
                        <th className="pb-4 font-medium">Route</th>
                        <th className="pb-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.slice(0, 5).map((shipment) => (
                        <tr key={shipment.id} className="border-b border-slate-50">
                          <td className="py-4 font-semibold">{shipment.id}</td>
                          <td className="py-4">{shipment.customerName}</td>
                          <td className="py-4 text-xs text-slate-500">
                            {shipment.origin} → {shipment.destination}
                          </td>
                          <td className="py-4">
                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                              shipment.status === "Delivered"
                                ? "bg-emerald-50 text-emerald-700"
                                : shipment.status === "In Transit"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                            }`}>
                              {shipment.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {!loading && shipments.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-slate-400">
                            No shipments available.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fleet overview */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold">Fleet Overview</h3>
                <p className="mt-1 text-xs text-slate-500">Vehicle availability</p>

                <div className="mt-6 space-y-5">
                  {[
                    { label: "Available", color: "bg-emerald-500", count: vehicles.filter(v => v.status === "Available").length },
                    { label: "On Trip", color: "bg-blue-500", count: vehicles.filter(v => v.status === "On Trip").length },
                    { label: "Under Maintenance", color: "bg-amber-500", count: vehicles.filter(v => v.status === "Under Maintenance").length }
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-slate-600">{item.label}</span>
                        <span className="font-bold">{loading ? "..." : item.count}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${vehicles.length ? item.count / vehicles.length * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <a href="/fleet" className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold hover:bg-slate-50">
                  Manage Fleet <ArrowUpRight size={16} />
                </a>
              </div>
            </section>

            {/* Bottom section */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold">Driver Availability</h3>
                <p className="mt-1 text-xs text-slate-500">Current driver status</p>

                <div className="mt-5 space-y-4">
                  {drivers.slice(0, 4).map((driver) => (
                    <div key={driver.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                          {driver.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{driver.name}</p>
                          <p className="text-xs text-slate-400">{driver.id}</p>
                        </div>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        driver.status === "Available"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {driver.status}
                      </span>
                    </div>
                  ))}
                  {!loading && drivers.length === 0 && (
                    <p className="py-5 text-center text-sm text-slate-400">No drivers available.</p>
                  )}
                </div>

                <a href="/drivers" className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold hover:bg-slate-50">
                  Manage Drivers <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold">Operations Summary</h3>
                <p className="mt-1 text-xs text-slate-500">Current logistics activity</p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Package size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Shipment Operations</p>
                      <p className="text-xs text-slate-400">{shipments.length} registered shipments</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                      <CheckCircle size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Delivered Shipments</p>
                      <p className="text-xs text-slate-400">
                        {shipments.filter(s => s.status === "Delivered").length} completed
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                      <Clock size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Pending Shipments</p>
                      <p className="text-xs text-slate-400">
                        {shipments.filter(s => s.status === "Pending").length} awaiting dispatch
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <footer className="pb-3 text-center text-xs text-slate-400">
              RouteSphere Logistics Platform © 2026. All rights reserved.
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
