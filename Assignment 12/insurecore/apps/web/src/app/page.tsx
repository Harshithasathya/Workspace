
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface DashboardData {
  totalProducts: number;
  totalQuotes: number;
  totalPolicies: number;
  totalClaims: number;
  pendingClaims: number;
  activePolicies: number;
}

const menuItems = [
  { name: "Dashboard", href: "/", icon: "▦" },
  { name: "Insurance Products", href: "/products", icon: "◈" },
  { name: "Quotes", href: "/quotes", icon: "▤" },
  { name: "Policies", href: "/policies", icon: "▣" },
  { name: "Claims", href: "/claims", icon: "◉" },
  { name: "Claims Review", href: "/review", icon: "✓" },
];

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<DashboardData>("/dashboard")
      .then(setData)
      .catch(() => setError("Unable to connect to the insurance server."));
  }, []);

  const stats = [
    { title: "Insurance Products", value: data?.totalProducts ?? "-", icon: "◈", color: "bg-blue-100 text-blue-700" },
    { title: "Total Quotes", value: data?.totalQuotes ?? "-", icon: "▤", color: "bg-purple-100 text-purple-700" },
    { title: "Active Policies", value: data?.activePolicies ?? "-", icon: "▣", color: "bg-green-100 text-green-700" },
    { title: "Total Claims", value: data?.totalClaims ?? "-", icon: "◉", color: "bg-orange-100 text-orange-700" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-slate-950 p-6 text-white md:block">
        <h1 className="text-2xl font-bold tracking-wide">InsureCore</h1>
        <p className="mt-1 text-xs text-slate-400">Insurance Management Platform</p>

        <nav className="mt-10 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-blue-600 hover:text-white"
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 text-xs text-slate-500">
          InsureCore © 2026
        </div>
      </aside>

      <main className="p-5 md:ml-64 md:p-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Insurance Management / Overview</p>
            <h2 className="mt-2 text-3xl font-bold">Dashboard</h2>
            <p className="mt-1 text-sm text-slate-500">
              Welcome to your insurance management workspace.
            </p>
          </div>

          <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
            <p className="text-xs text-slate-500">Account</p>
            <p className="font-semibold">Administrator</p>
          </div>
        </header>

        {error && (
          <div className="mt-6 rounded-lg bg-red-100 p-4 text-sm text-red-700">
            {error} Make sure the backend is running on port 5008.
          </div>
        )}

        <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <p className="mt-3 text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`rounded-xl p-4 text-2xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">Claims Overview</h3>
            <p className="mt-2 text-sm text-slate-500">
              Monitor submitted insurance claims.
            </p>

            <div className="mt-6 flex items-center justify-between rounded-xl bg-orange-50 p-5">
              <div>
                <p className="text-sm text-slate-600">Pending Claims</p>
                <p className="mt-2 text-3xl font-bold text-orange-600">
                  {data?.pendingClaims ?? "-"}
                </p>
              </div>
              <span className="text-4xl text-orange-500">◉</span>
            </div>

            <Link href="/review" className="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Review Claims
            </Link>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">Quick Actions</h3>
            <p className="mt-2 text-sm text-slate-500">
              Access important insurance operations.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link href="/products" className="rounded-xl border p-4 transition hover:border-blue-500 hover:bg-blue-50">
                <span className="text-2xl">◈</span>
                <p className="mt-2 font-semibold">View Products</p>
                <p className="mt-1 text-xs text-slate-500">Explore coverage plans</p>
              </Link>

              <Link href="/quotes" className="rounded-xl border p-4 transition hover:border-blue-500 hover:bg-blue-50">
                <span className="text-2xl">▤</span>
                <p className="mt-2 font-semibold">Create Quote</p>
                <p className="mt-1 text-xs text-slate-500">Request insurance pricing</p>
              </Link>

              <Link href="/policies" className="rounded-xl border p-4 transition hover:border-blue-500 hover:bg-blue-50">
                <span className="text-2xl">▣</span>
                <p className="mt-2 font-semibold">Manage Policies</p>
                <p className="mt-1 text-xs text-slate-500">View policy records</p>
              </Link>

              <Link href="/claims" className="rounded-xl border p-4 transition hover:border-blue-500 hover:bg-blue-50">
                <span className="text-2xl">✓</span>
                <p className="mt-2 font-semibold">Submit Claim</p>
                <p className="mt-1 text-xs text-slate-500">Submit a new claim</p>
              </Link>
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-slate-400">
          InsureCore Insurance Platform · Demonstration project with sample data
        </footer>
      </main>
    </div>
  );
}
