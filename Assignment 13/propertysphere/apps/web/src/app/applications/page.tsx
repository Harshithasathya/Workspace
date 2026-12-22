
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
}

interface Application {
  id: number;
  propertyId: number;
  applicantName: string;
  email: string;
  monthlyIncome: number;
  status: string;
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    applicantName: "",
    email: "",
    monthlyIncome: "",
  });

  async function loadData() {
    try {
      const [applicationData, propertyData] = await Promise.all([
        apiRequest<Application[]>("/applications"),
        apiRequest<Property[]>("/properties"),
      ]);

      setApplications(applicationData);
      setProperties(propertyData);
    } catch {
      setError("Unable to load applications. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function submitApplication(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<Application>("/applications", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        propertyId: "",
        applicantName: "",
        email: "",
        monthlyIncome: "",
      });

      await loadData();
      alert("Rental application submitted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit application."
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
          Rental Applications
        </h1>
        <p className="mb-8 text-slate-500">
          Submit and track applications for rental properties.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Submit New Application
          </h2>

          <form onSubmit={submitApplication} className="grid gap-4 md:grid-cols-2">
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
              placeholder="Applicant full name"
              className="rounded-lg border p-3"
              value={form.applicantName}
              onChange={(e) =>
                setForm({ ...form, applicantName: e.target.value })
              }
            />

            <input
              required
              type="email"
              placeholder="Email address"
              className="rounded-lg border p-3"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              required
              type="number"
              min="1"
              placeholder="Monthly income (₹)"
              className="rounded-lg border p-3"
              value={form.monthlyIncome}
              onChange={(e) =>
                setForm({ ...form, monthlyIncome: e.target.value })
              }
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
            >
              Submit Application
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            All Applications ({applications.length})
          </h2>

          {applications.length === 0 ? (
            <p className="text-slate-500">No applications submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {applications.map((application) => {
                const property = properties.find(
                  (p) => p.id === application.propertyId
                );

                return (
                  <div key={application.id} className="rounded-lg border p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-bold text-slate-900">
                        {application.applicantName}
                      </h3>
                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                        {application.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-600">
                      Property: {property?.title || `Property #${application.propertyId}`}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {application.email}
                    </p>
                    <p className="mt-2 font-semibold text-blue-700">
                      Monthly Income: ₹{application.monthlyIncome.toLocaleString("en-IN")}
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
