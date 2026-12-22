
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
}

interface Visit {
  id: number;
  propertyId: number;
  name: string;
  date: string;
  status: string;
}

export default function VisitsPage() {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    name: "",
    date: "",
  });

  async function loadData() {
    try {
      const [visitData, propertyData] = await Promise.all([
        apiRequest<Visit[]>("/visits"),
        apiRequest<Property[]>("/properties"),
      ]);

      setVisits(visitData);
      setProperties(propertyData);
    } catch {
      setError("Unable to load site visits. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function scheduleVisit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<Visit>("/visits", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({ propertyId: "", name: "", date: "" });
      await loadData();
      alert("Site visit scheduled successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to schedule visit.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mb-2 mt-5 text-3xl font-bold text-slate-900">
          Site Visits
        </h1>
        <p className="mb-8 text-slate-500">
          Schedule property inspections and manage tenant appointments.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Schedule a Property Visit
          </h2>

          <form onSubmit={scheduleVisit} className="grid gap-4 md:grid-cols-2">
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
              placeholder="Visitor name"
              className="rounded-lg border p-3"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              required
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="rounded-lg border p-3 md:col-span-2"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
            >
              Schedule Visit
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Scheduled Visits ({visits.length})
          </h2>

          {visits.length === 0 ? (
            <p className="text-slate-500">No site visits scheduled yet.</p>
          ) : (
            <div className="space-y-4">
              {visits.map((visit) => {
                const property = properties.find(
                  (p) => p.id === visit.propertyId
                );

                return (
                  <div
                    key={visit.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-5"
                  >
                    <div>
                      <h3 className="font-bold text-slate-900">{visit.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {property?.title || `Property #${visit.propertyId}`}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        📅 {visit.date}
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {visit.status}
                    </span>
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
