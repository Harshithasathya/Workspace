
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Property {
  id: number;
  title: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  rent: number;
  status: string;
  owner: string;
  description: string;
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    location: "",
    type: "Apartment",
    bedrooms: "2",
    bathrooms: "1",
    area: "",
    rent: "",
    owner: "",
    description: "",
  });

  async function loadProperties() {
    try {
      setError("");
      const data = await apiRequest<Property[]>("/properties");
      setProperties(data);
    } catch {
      setError("Unable to load properties. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProperties();
  }, []);

  async function addProperty(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<Property>("/properties", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        title: "",
        location: "",
        type: "Apartment",
        bedrooms: "2",
        bathrooms: "1",
        area: "",
        rent: "",
        owner: "",
        description: "",
      });

      await loadProperties();
      alert("Property added successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add property.");
    }
  }

  const filteredProperties = properties.filter((property) =>
    `${property.title} ${property.location} ${property.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-5">
          <h1 className="text-3xl font-bold text-slate-900">Properties</h1>
          <p className="mt-2 text-slate-500">
            Browse available properties and manage property listings.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Add New Property
          </h2>

          <form onSubmit={addProperty} className="grid gap-4 md:grid-cols-2">
            <input
              required
              placeholder="Property title"
              className="rounded-lg border p-3"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <input
              required
              placeholder="Location"
              className="rounded-lg border p-3"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />

            <select
              className="rounded-lg border p-3"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option>Apartment</option>
              <option>House</option>
              <option>Villa</option>
              <option>Commercial</option>
            </select>

            <input
              required
              type="number"
              min="1"
              placeholder="Area (sq. ft.)"
              className="rounded-lg border p-3"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
            />

            <input
              required
              type="number"
              min="1"
              placeholder="Monthly rent (₹)"
              className="rounded-lg border p-3"
              value={form.rent}
              onChange={(e) => setForm({ ...form, rent: e.target.value })}
            />

            <input
              required
              placeholder="Owner name"
              className="rounded-lg border p-3"
              value={form.owner}
              onChange={(e) => setForm({ ...form, owner: e.target.value })}
            />

            <input
              type="number"
              min="0"
              placeholder="Bedrooms"
              className="rounded-lg border p-3"
              value={form.bedrooms}
              onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
            />

            <input
              type="number"
              min="0"
              placeholder="Bathrooms"
              className="rounded-lg border p-3"
              value={form.bathrooms}
              onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
            />

            <textarea
              placeholder="Property description"
              className="rounded-lg border p-3 md:col-span-2"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
            >
              Add Property
            </button>
          </form>
        </section>

        <div className="mb-6">
          <input
            placeholder="Search by property name, location or type..."
            className="w-full rounded-lg border bg-white p-4"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <h2 className="mb-5 text-xl font-bold text-slate-900">
          Property Listings ({filteredProperties.length})
        </h2>

        {loading ? (
          <p>Loading properties...</p>
        ) : filteredProperties.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-slate-500">
            No properties found.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="overflow-hidden rounded-xl border bg-white shadow-sm"
              >
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 text-6xl">
                  🏠
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {property.type}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      property.status === "Available"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-200 text-slate-700"
                    }`}>
                      {property.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {property.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    📍 {property.location}
                  </p>

                  <p className="mt-3 text-sm text-slate-600">
                    🛏️ {property.bedrooms} Bedrooms · 🛁 {property.bathrooms} Bathrooms
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    📐 {property.area} sq. ft.
                  </p>

                  <p className="mt-4 text-2xl font-bold text-blue-700">
                    ₹{property.rent.toLocaleString("en-IN")}
                    <span className="text-sm font-normal text-slate-500"> / month</span>
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Owner: {property.owner}
                  </p>

                  <p className="mt-3 text-sm text-slate-600">
                    {property.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
