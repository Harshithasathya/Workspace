
"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard, Wallet, ShoppingCart, Package,
  Users, FileText, CreditCard, BarChart3, Settings,
  Bell, Search, Menu, X, TrendingUp, ArrowUpRight,
  ArrowDownRight, Clock, CheckCircle, AlertCircle,
  Truck, ClipboardList, Building2
} from "lucide-react";

const API = "http://localhost:5004";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Finance", icon: Wallet },
  { name: "Vendors", icon: Building2 },
  { name: "Procurement", icon: ShoppingCart },
  { name: "Inventory", icon: Package },
  { name: "Sales", icon: Users },
  { name: "Invoices", icon: FileText },
  { name: "Payments", icon: CreditCard },
  { name: "Approvals", icon: ClipboardList },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings }
];

const initialStats = [
  { title: "Total Revenue", value: "₹0", change: "No financial data yet", icon: Wallet, color: "blue" },
  { title: "Purchase Orders", value: "0", change: "No orders yet", icon: ShoppingCart, color: "purple" },
  { title: "Inventory Items", value: "0", change: "No stock data yet", icon: Package, color: "orange" },
  { title: "Pending Approvals", value: "0", change: "No pending approvals", icon: Clock, color: "green" }
];

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [modules, setModules] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch(`${API}/api/modules`);
        if (!response.ok) throw new Error("Backend unavailable");

        const data = await response.json();
        setModules(data.modules || []);
        setApiStatus("Connected");
      } catch {
        setApiStatus("Disconnected");
      }
    }

    checkBackend();
  }, []);

  const filteredNavigation = navigation.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-800">

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#14213d] text-white transition-transform lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>

        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
            <Building2 size={23} />
          </div>
          <div>
            <h1 className="text-xl font-bold">EnterpriseX</h1>
            <p className="text-xs text-blue-200">Enterprise ERP System</p>
          </div>
          <button
            className="ml-auto lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {filteredNavigation.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActive(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active === item.name
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {active === item.name && (
                    <ArrowUpRight size={16} className="ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-bold">
              EA
            </div>
            <div>
              <p className="text-sm font-semibold">ERP Administrator</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">

        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>
            <div>
              <h2 className="text-xl font-bold">{active}</h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                EnterpriseX / {active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search modules..."
                className="w-36 bg-transparent text-sm outline-none"
              />
            </div>

            <button className="relative rounded-xl border border-slate-200 p-2.5">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 sm:flex">
              EA
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Welcome to EnterpriseX
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your integrated enterprise resource planning workspace.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600">
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
              })}
            </div>
          </div>

          <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            {apiStatus === "Connected" ? (
              <CheckCircle className="text-green-600" size={21} />
            ) : (
              <AlertCircle className="text-orange-500" size={21} />
            )}
            <div>
              <p className="text-sm font-semibold">Backend Status: {apiStatus}</p>
              <p className="text-xs text-slate-500">
                Express API — localhost:5004
              </p>
            </div>
            <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
              {modules.length} modules registered
            </span>
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {initialStats.map(stat => {
              const Icon = stat.icon;
              const colors: Record<string, string> = {
                blue: "bg-blue-50 text-blue-600",
                purple: "bg-purple-50 text-purple-600",
                orange: "bg-orange-50 text-orange-600",
                green: "bg-green-50 text-green-600"
              };

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${colors[stat.color]}`}>
                      <Icon size={22} />
                    </div>
                    <TrendingUp className="text-slate-300" size={19} />
                  </div>
                  <p className="mt-5 text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <h3 className="mt-1 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    {stat.change}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-6 xl:grid-cols-3">

            <section className="rounded-2xl border border-slate-100 bg-white p-6 xl:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">ERP Modules</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage your business operations
                  </p>
                </div>
                <Building2 className="text-blue-600" size={23} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {navigation.slice(1, 10).map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setActive(item.name)}
                      className="rounded-xl border border-slate-100 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                          <Icon size={21} />
                        </div>
                        <ArrowUpRight size={17} className="text-slate-400" />
                      </div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Open {item.name} module
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6">
              <h3 className="text-lg font-bold">System Overview</h3>
              <p className="mt-1 text-sm text-slate-500">
                EnterpriseX service information
              </p>

              <div className="mt-6 space-y-5">
                {[
                  { label: "Finance", detail: "Financial management", icon: Wallet },
                  { label: "Procurement", detail: "Purchasing operations", icon: Truck },
                  { label: "Inventory", detail: "Stock management", icon: Package },
                  { label: "Sales", detail: "Orders and invoicing", icon: ShoppingCart },
                  { label: "Reporting", detail: "Business analytics", icon: BarChart3 }
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2.5">
                        <Icon size={19} className="text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.label}</p>
                        <p className="text-xs text-slate-400">{item.detail}</p>
                      </div>
                      <CheckCircle className="ml-auto text-green-500" size={17} />
                    </div>
                  );
                })}
              </div>
            </section>

          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-blue-100">EnterpriseX ERP</p>
                <h3 className="mt-1 text-xl font-bold">
                  One platform. Connected business operations.
                </h3>
                <p className="mt-2 text-sm text-blue-100">
                  Finance, procurement, inventory, sales and reporting.
                </p>
              </div>
              <Building2 size={36} />
            </div>
          </div>

          <footer className="mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
            © 2026 EnterpriseX ERP. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
