
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
}

interface Lease {
  id: number;
  propertyId: number;
  tenantName: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  status: string;
}

export default function LeasesPage() {
  const [leases, setLeases] = useState<Lease[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    tenantName: "",
    startDate: "",
    endDate: "",
    monthlyRent: "",
  });

  async function loadData() {
    try {
      const [leaseData, propertyData] = await Promise.all([
        apiRequest<Lease[]>("/leases"),
        apiRequest<Property[]>("/properties"),
      ]);

      setLeases(leaseData);
      setProperties(propertyData);
    } catch {
      setError("Unable to load leases. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createLease(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (form.endDate <= form.startDate) {
      setError("Lease end date must be after the start date.");
      return;
    }

    try {
      setError("");

      await apiRequest<Lease>("/leases", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        propertyId: "",
        tenantName: "",
        startDate: "",
        endDate: "",
        monthlyRent: "",
      });

      await loadData();
      alert("Lease created successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create lease.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mb-2 mt-5 text-3xl font-bold text-slate-900">
          Lease Management
        </h1>
        <p className="mb-8 text-slate-500">
          Create and manage property rental agreements.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Create New Lease
          </h2>

          <form onSubmit={createLease} className="grid gap-4 md:grid-cols-2">
            <select
              required
              className="rounded-lg border p-3"
              value={form.propertyId}
              onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
            >
              <option value="">Select Property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} - {property.location}
                </option>
              ))}
            </select>

            <input
              required
              placeholder="Tenant name"
              className="rounded-lg border p-3"
              value={form.tenantName}
              onChange={(e) => setForm({ ...form, tenantName: e.target.value })}
            />

            <label className="text-sm text-slate-600">
              Lease Start Date
              <input
                required
                type="date"
                className="mt-1 w-full rounded-lg border p-3"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </label>

            <label className="text-sm text-slate-600">
              Lease End Date
              <input
                required
                type="date"
                min={form.startDate || undefined}
                className="mt-1 w-full rounded-lg border p-3"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </label>

            <input
              required
              type="number"
              min="1"
              placeholder="Monthly rent (₹)"
              className="rounded-lg border p-3"
              value={form.monthlyRent}
              onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })}
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
            >
              Create Lease
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            All Leases ({leases.length})
          </h2>

          {leases.length === 0 ? (
            <p className="text-slate-500">No leases created yet.</p>
          ) : (
            <div className="space-y-4">
              {leases.map((lease) => {
                const property = properties.find(
                  (p) => p.id === lease.propertyId
                );

                return (
                  <div key={lease.id} className="rounded-lg border p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-bold text-slate-900">
                        {lease.tenantName}
                      </h3>
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {lease.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-600">
                      {property?.title || `Property #${lease.propertyId}`}
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      {lease.startDate} to {lease.endDate}
                    </p>
                    <p className="mt-3 text-xl font-bold text-blue-700">
                      ₹{lease.monthlyRent.toLocaleString("en-IN")} / month
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
