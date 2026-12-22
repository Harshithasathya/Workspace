
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
}

interface Inquiry {
  id: number;
  propertyId: number;
  name: string;
  email: string;
  message: string;
  status: string;
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    name: "",
    email: "",
    message: "",
  });

  async function loadData() {
    try {
      const [inquiryData, propertyData] = await Promise.all([
        apiRequest<Inquiry[]>("/inquiries"),
        apiRequest<Property[]>("/properties"),
      ]);

      setInquiries(inquiryData);
      setProperties(propertyData);
    } catch {
      setError("Unable to load inquiries. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function submitInquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<Inquiry>("/inquiries", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({ propertyId: "", name: "", email: "", message: "" });
      await loadData();
      alert("Inquiry submitted successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit inquiry.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mb-2 mt-5 text-3xl font-bold text-slate-900">
          Property Inquiries
        </h1>
        <p className="mb-8 text-slate-500">
          Manage questions and requests from prospective tenants.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Submit a New Inquiry
          </h2>

          <form onSubmit={submitInquiry} className="grid gap-4 md:grid-cols-2">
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
              placeholder="Your name"
              className="rounded-lg border p-3"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              required
              type="email"
              placeholder="Email address"
              className="rounded-lg border p-3"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <textarea
              placeholder="Write your inquiry..."
              className="rounded-lg border p-3 md:col-span-2"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
            >
              Submit Inquiry
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            All Inquiries ({inquiries.length})
          </h2>

          {inquiries.length === 0 ? (
            <p className="text-slate-500">No inquiries submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inquiry) => {
                const property = properties.find(
                  (p) => p.id === inquiry.propertyId
                );

                return (
                  <div key={inquiry.id} className="rounded-lg border p-5">
                    <div className="flex flex-wrap justify-between gap-3">
                      <h3 className="font-bold text-slate-900">
                        {inquiry.name}
                      </h3>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        {inquiry.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-600">
                      {property?.title || `Property #${inquiry.propertyId}`}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {inquiry.email}
                    </p>
                    <p className="mt-3 text-slate-700">{inquiry.message}</p>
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
