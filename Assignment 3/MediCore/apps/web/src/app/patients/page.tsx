
"use client";

import { useState } from "react";

export default function PatientsPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Patient registration submitted successfully! (Demo only)");
    event.currentTarget.reset();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-sm font-medium text-teal-700 hover:underline">
          ← Back to Dashboard
        </a>

        <div className="mb-6 mt-5">
          <h1 className="text-3xl font-bold text-slate-800">
            Patient Registration
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Register a new patient in the MediCore hospital system.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border bg-white p-6 shadow-sm"
        >
          <section>
            <h2 className="mb-4 border-b pb-3 text-lg font-semibold">
              Personal Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter full name"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Date of Birth *
                </label>
                <input
                  required
                  type="date"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Gender *
                </label>
                <select
                  required
                  defaultValue=""
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                >
                  <option value="" disabled>Select gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Blood Group
                </label>
                <select
                  defaultValue=""
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                >
                  <option value="">Select blood group</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                  <option>O+</option>
                  <option>O-</option>
                  <option>Unknown</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b pb-3 text-lg font-semibold">
              Contact Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10-digit phone number"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Residential Address *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Enter residential address"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b pb-3 text-lg font-semibold">
              Emergency Contact
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Contact Person
                </label>
                <input
                  type="text"
                  placeholder="Emergency contact name"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Emergency Phone
                </label>
                <input
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10-digit phone number"
                  className="w-full rounded-lg border p-3 outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </section>

          <div className="flex flex-wrap items-center gap-4 border-t pt-5">
            <button
              type="submit"
              className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
            >
              Register Patient
            </button>

            <button
              type="reset"
              onClick={() => setMessage("")}
              className="rounded-lg border px-6 py-3 font-semibold hover:bg-slate-100"
            >
              Clear Form
            </button>
          </div>

          {message && (
            <p className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
              {message}
            </p>
          )}
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          MediCore Demo — Use synthetic information only.
        </p>
      </div>
    </main>
  );
}
