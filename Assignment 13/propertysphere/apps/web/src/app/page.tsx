
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface DashboardData {
  totalProperties: number;
  availableProperties: number;
  rentedProperties: number;
  totalInquiries: number;
  totalApplications: number;
  activeLeases: number;
  pendingMaintenance: number;
  totalPayments: number;
}

const menuItems = [
  { name: "Dashboard", href: "/", icon: "📊" },
  { name: "Properties", href: "/properties", icon: "🏠" },
  { name: "Inquiries", href: "/inquiries", icon: "📩" },
  { name: "Site Visits", href: "/visits", icon: "📅" },
  { name: "Applications", href: "/applications", icon: "📋" },
  { name: "Leases", href: "/leases", icon: "📄" },
  { name: "Rent & Payments", href: "/payments", icon: "💰" },
  { name: "Maintenance", href: "/maintenance", icon: "🔧" },
];

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5013/api/dashboard")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load dashboard");
        return response.json();
      })
      .then(setData)
      .catch(() => setError("Could not connect to the backend."));
  }, []);

  const stats = [
    { label: "Total Properties", value: data?.totalProperties ?? 0, icon: "🏘️" },
    { label: "Available Properties", value: data?.availableProperties ?? 0, icon: "🔑" },
    { label: "Rented Properties", value: data?.rentedProperties ?? 0, icon: "🏡" },
    { label: "Total Inquiries", value: data?.totalInquiries ?? 0, icon: "📩" },
    { label: "Applications", value: data?.totalApplications ?? 0, icon: "📋" },
    { label: "Active Leases", value: data?.activeLeases ?? 0, icon: "📄" },
    { label: "Pending Maintenance", value: data?.pendingMaintenance ?? 0, icon: "🔧" },
    { label: "Payments Recorded", value: data?.totalPayments ?? 0, icon: "💳" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="w-full bg-slate-950 p-6 text-white md:min-h-screen md:w-64">
        <h1 className="mb-2 text-2xl font-bold">PropertySphere</h1>
        <p className="mb-8 text-sm text-slate-400">Property Management</p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition hover:bg-slate-800"
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">PROPERTY MANAGEMENT PLATFORM</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Dashboard
          </h2>
          <p className="mt-2 text-slate-500">
            Welcome to your PropertySphere management workspace.
          </p>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error} Make sure the backend is running on port 5013.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 text-3xl">{stat.icon}</div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {data ? stat.value : "—"}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Quick Actions
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/properties" className="rounded-lg bg-blue-600 p-4 text-center font-medium text-white hover:bg-blue-700">
              Browse Properties
            </Link>
            <Link href="/inquiries" className="rounded-lg bg-indigo-600 p-4 text-center font-medium text-white hover:bg-indigo-700">
              View Inquiries
            </Link>
            <Link href="/applications" className="rounded-lg bg-emerald-600 p-4 text-center font-medium text-white hover:bg-emerald-700">
              Applications
            </Link>
            <Link href="/maintenance" className="rounded-lg bg-orange-500 p-4 text-center font-medium text-white hover:bg-orange-600">
              Maintenance
            </Link>
          </div>
        </section>

        <p className="mt-8 text-center text-sm text-slate-400">
          PropertySphere © 2026 | Property & Rental Management
        </p>
      </main>
    </div>
  );
}
