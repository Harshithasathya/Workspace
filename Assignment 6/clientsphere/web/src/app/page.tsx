
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  LayoutDashboard,
  Users,
  Building2,
  Target,
  CalendarDays,
  Settings,
  Search,
  Bell,
  Plus,
  TrendingUp,
  MoreHorizontal,
  Mail,
  Phone,
  Menu,
  X,
  Loader2,
  RefreshCw,
} from "lucide-react";

interface Lead {
  id: number;
  name: string;
  email: string;
  company: string;
  status: string;
  source: string;
  score: number;
}

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Leads", icon: Users },
  { name: "Contacts", icon: Users },
  { name: "Companies", icon: Building2 },
  { name: "Opportunities", icon: Target },
  { name: "Activities", icon: CalendarDays },
];

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [showLeadForm, setShowLeadForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    source: "Website",
  });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5002/api/leads");

      if (!response.ok) {
        throw new Error("Unable to load leads");
      }

      const result = await response.json();
      setLeads(result.data || []);
    } catch {
      setError(
        "Could not connect to the CRM server. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleAddLead = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.company.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("http://localhost:5002/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          source: formData.source,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to create lead");
      }

      setFormData({
        name: "",
        email: "",
        company: "",
        source: "Website",
      });

      setShowLeadForm(false);
      await fetchLeads();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredLeads = leads.filter((lead) =>
    `${lead.name} ${lead.email} ${lead.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const qualifiedLeads = leads.filter(
    (lead) => lead.status === "Qualified"
  ).length;

  const stats = [
    {
      title: "Total Leads",
      value: leads.length,
      icon: Users,
      color: "bg-blue-100 text-blue-700",
      change: "Active prospects",
    },
    {
      title: "Qualified Leads",
      value: qualifiedLeads,
      icon: Target,
      color: "bg-green-100 text-green-700",
      change: "Ready for sales",
    },
    {
      title: "Companies",
      value: new Set(leads.map((lead) => lead.company)).size,
      icon: Building2,
      color: "bg-purple-100 text-purple-700",
      change: "Across your pipeline",
    },
    {
      title: "Average Lead Score",
      value: leads.length
        ? Math.round(
            leads.reduce((sum, lead) => sum + lead.score, 0) /
              leads.length
          )
        : 0,
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-700",
      change: "Out of 100 points",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Add Lead Modal */}
      {showLeadForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Add New Lead</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the prospect details below.
                </p>
              </div>

              <button
                onClick={() => setShowLeadForm(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddLead} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Full Name *
                </label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Company *
                </label>
                <input
                  required
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      company: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Lead Source
                </label>
                <select
                  value={formData.source}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      source: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option>Website</option>
                  <option>Referral</option>
                  <option>LinkedIn</option>
                  <option>Advertisement</option>
                  <option>Manual</option>
                </select>
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLeadForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Lead"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">

        {/* Sidebar */}
        {mobileMenu && (
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setMobileMenu(false)}
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Target size={23} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  ClientSphere
                </h1>
                <p className="text-xs text-slate-500">CRM Workspace</p>
              </div>
            </div>

            <button
              className="lg:hidden"
              onClick={() => setMobileMenu(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActiveNav(item.name);
                      setMobileMenu(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      activeNav === item.name
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto border-t border-slate-100 p-4">
            <button
              onClick={() => setActiveNav("Settings")}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
            >
              <Settings size={19} />
              Settings
            </button>

            <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                HS
              </div>
              <div>
                <p className="text-sm font-semibold">CRM Admin</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden"
                onClick={() => setMobileMenu(true)}
                aria-label="Open menu"
              >
                <Menu size={23} />
              </button>

              <div>
                <p className="text-sm text-slate-500">
                  Workspace / Overview
                </p>
                <h2 className="text-lg font-bold">{activeNav}</h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell size={19} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="hidden items-center gap-2 sm:flex">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  HS
                </div>
                <span className="text-sm font-medium">Admin</span>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-8">

            {/* Welcome */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-blue-600">
                  SALES MANAGEMENT
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  Welcome to ClientSphere
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Manage your customers, leads and sales activities in one place.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowLeadForm(true);
                  setFormError("");
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                <Plus size={18} />
                Add New Lead
              </button>
            </section>

            {/* Statistics */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>
                      <div className={`rounded-xl p-2.5 ${stat.color}`}>
                        <Icon size={20} />
                      </div>
                    </div>

                    <p className="mt-5 text-3xl font-bold">{stat.value}</p>
                    <p className="mt-2 text-xs text-slate-500">
                      {stat.change}
                    </p>
                  </div>
                );
              })}
            </section>

            {/* Sales overview */}
            <section className="grid gap-6 xl:grid-cols-3">
              <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-sm xl:col-span-2">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-medium text-blue-100">
                      YOUR SALES WORKSPACE
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">
                      Build stronger customer relationships.
                    </h3>
                    <p className="mt-2 max-w-lg text-sm text-blue-100">
                      Track prospects, organize opportunities and keep your
                      sales pipeline moving.
                    </p>
                  </div>

                  <div className="hidden h-20 w-20 items-center justify-center rounded-2xl bg-white/15 sm:flex">
                    <TrendingUp size={42} />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">Lead Overview</h3>
                  <MoreHorizontal size={20} className="text-slate-400" />
                </div>

                <div className="mt-6 space-y-5">
                  {["New", "Contacted", "Qualified"].map((status) => {
                    const count = leads.filter(
                      (lead) => lead.status === status
                    ).length;

                    const percentage = leads.length
                      ? (count / leads.length) * 100
                      : 0;

                    return (
                      <div key={status}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="text-slate-600">{status}</span>
                          <span className="font-semibold">{count}</span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Recent Leads */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold">Recent Leads</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Customer prospects retrieved from your CRM database.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                    <Search size={17} className="text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search leads..."
                      className="w-full min-w-0 bg-transparent text-sm outline-none sm:w-40"
                    />
                  </div>

                  <button
                    onClick={fetchLeads}
                    className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                    aria-label="Refresh leads"
                  >
                    <RefreshCw size={17} />
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="flex items-center justify-center gap-3 p-12 text-slate-500">
                  <Loader2 className="animate-spin" size={22} />
                  Loading CRM leads...
                </div>
              ) : error ? (
                <div className="p-10 text-center">
                  <p className="text-sm text-red-600">{error}</p>
                  <button
                    onClick={fetchLeads}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  No leads found.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[750px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Lead</th>
                        <th className="px-6 py-4 font-semibold">Company</th>
                        <th className="px-6 py-4 font-semibold">Source</th>
                        <th className="px-6 py-4 font-semibold">Status</th>
                        <th className="px-6 py-4 font-semibold">Lead Score</th>
                        <th className="px-6 py-4 font-semibold">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <div className="font-semibold">{lead.name}</div>
                            <div className="mt-1 text-xs text-slate-500">
                              {lead.email}
                            </div>
                          </td>

                          <td className="px-6 py-4 font-medium text-slate-700">
                            {lead.company}
                          </td>

                          <td className="px-6 py-4 text-slate-600">
                            {lead.source}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                lead.status === "Qualified"
                                  ? "bg-green-100 text-green-700"
                                  : lead.status === "Contacted"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {lead.status}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <span className="font-bold">{lead.score}</span>
                            <span className="text-slate-400"> / 100</span>
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3 text-slate-400">
                              <button aria-label={`Email ${lead.name}`}>
                                <Mail size={17} />
                              </button>
                              <button aria-label={`Call ${lead.name}`}>
                                <Phone size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
                Showing {filteredLeads.length} of {leads.length} leads
              </div>
            </section>

            <footer className="flex flex-col justify-between gap-2 pb-4 text-xs text-slate-400 sm:flex-row">
              <p>© 2026 ClientSphere CRM. All rights reserved.</p>
              <p>Enterprise Customer Relationship Management</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
