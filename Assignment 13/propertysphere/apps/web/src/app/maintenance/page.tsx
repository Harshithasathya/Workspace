
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
}

interface MaintenanceRequest {
  id: number;
  propertyId: number;
  tenantName: string;
  issue: string;
  description: string;
  status: string;
}

export default function MaintenancePage() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    tenantName: "",
    issue: "",
    description: "",
  });

  async function loadData() {
    try {
      const [requestData, propertyData] = await Promise.all([
        apiRequest<MaintenanceRequest[]>("/maintenance"),
        apiRequest<Property[]>("/properties"),
      ]);

      setRequests(requestData);
      setProperties(propertyData);
    } catch {
      setError("Unable to load maintenance requests. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function submitRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<MaintenanceRequest>("/maintenance", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        propertyId: "",
        tenantName: "",
        issue: "",
        description: "",
      });

      await loadData();
      alert("Maintenance request submitted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit maintenance request."
      );
    }
  }

  async function updateStatus(id: number, status: string) {
    try {
      setError("");

      await apiRequest<MaintenanceRequest>(`/maintenance/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update request status."
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mb-2 mt-5 text-3xl font-bold text-slate-900">
          Maintenance Management
        </h1>

        <p className="mb-8 text-slate-500">
          Submit maintenance requests and track their progress.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Create Maintenance Request
          </h2>

          <form onSubmit={submitRequest} className="grid gap-4 md:grid-cols-2">
            <select
              required
              className="rounded-lg border p-3"
              value={form.propertyId}
              onChange={(e) =>
                setForm({ ...form, propertyId: e.target.value })
              }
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
              onChange={(e) =>
                setForm({ ...form, tenantName: e.target.value })
              }
            />

            <input
              required
              placeholder="Issue (e.g. Plumbing, Electrical)"
              className="rounded-lg border p-3 md:col-span-2"
              value={form.issue}
              onChange={(e) =>
                setForm({ ...form, issue: e.target.value })
              }
            />

            <textarea
              required
              placeholder="Describe the maintenance problem"
              rows={4}
              className="rounded-lg border p-3 md:col-span-2"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
            >
              Submit Request
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Maintenance Requests ({requests.length})
          </h2>

          {requests.length === 0 ? (
            <p className="text-slate-500">No maintenance requests yet.</p>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-lg border p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {request.issue}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600">
                        Tenant: {request.tenantName}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Property ID: {request.propertyId}
                      </p>

                      <p className="mt-2 text-sm text-slate-600">
                        {request.description}
                      </p>
                    </div>

                    <div className="min-w-40">
                      <label className="mb-2 block text-xs font-semibold text-slate-500">
                        Update Status
                      </label>

                      <select
                        value={request.status}
                        onChange={(e) =>
                          updateStatus(request.id, e.target.value)
                        }
                        className="w-full rounded-lg border p-2 text-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
