
"use client";

import { useEffect, useState } from "react";
import { Building2, Plus, Trash2, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";

type Organization = {
  id: string;
  name: string;
  plan: string;
  status: string;
  createdAt: string;
};

const API_URL = "http://localhost:5005/api/organizations";

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("Free");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function fetchOrganizations() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load organizations");
      }

      setOrganizations(
        Array.isArray(data.organizations) ? data.organizations : []
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to connect to backend"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrganizations();
  }, []);

  async function addOrganization(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, plan, status: "Active" })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create organization");
      }

      setName("");
      setPlan("Free");
      setMessage("Organization created successfully.");
      await fetchOrganizations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create organization"
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteOrganization(id: string) {
    if (!window.confirm("Are you sure you want to delete this organization?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete organization");
      }

      setMessage("Organization deleted successfully.");
      await fetchOrganizations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete organization"
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <Building2 className="text-cyan-400" size={30} />
              <h1 className="text-3xl font-bold">Organizations</h1>
            </div>
            <p className="text-slate-400">
              Create and manage your AgentSphere organizations.
            </p>
          </div>

          <button
            onClick={fetchOrganizations}
            className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
            {message}
          </div>
        )}

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-5 text-xl font-semibold">Add Organization</h2>

          <form
            onSubmit={addOrganization}
            className="grid gap-4 md:grid-cols-3"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Organization name"
              maxLength={100}
              required
              className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
            />

            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
            >
              <option value="Free">Free Plan</option>
              <option value="Pro">Pro Plan</option>
              <option value="Enterprise">Enterprise Plan</option>
            </select>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
            >
              <Plus size={18} />
              {saving ? "Creating..." : "Create Organization"}
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Organization List</h2>
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
              {organizations.length} Organizations
            </span>
          </div>

          {loading ? (
            <p className="py-8 text-center text-slate-400">
              Loading organizations...
            </p>
          ) : organizations.length === 0 ? (
            <p className="py-8 text-center text-slate-400">
              No organizations found. Create your first organization above.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 text-slate-400">
                  <tr>
                    <th className="p-3">Organization</th>
                    <th className="p-3">Plan</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Created</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {organizations.map((org) => (
                    <tr
                      key={org.id}
                      className="border-b border-slate-800/70"
                    >
                      <td className="p-3 font-medium">{org.name}</td>
                      <td className="p-3">{org.plan}</td>
                      <td className="p-3">
                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
                          {org.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">
                        {new Date(org.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => deleteOrganization(org.id)}
                          className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                          title="Delete organization"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
