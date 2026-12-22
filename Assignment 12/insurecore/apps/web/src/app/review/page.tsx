
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Claim {
  id: number;
  customer: string;
  policyNumber: string;
  claimType: string;
  amount: number;
  description: string;
  status: string;
}

export default function ReviewPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadClaims() {
    try {
      const result = await apiRequest<Claim[]>("/claims");
      setClaims(result);
      setError("");
    } catch {
      setError("Unable to load claims. Check that the backend is running.");
    }
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function updateStatus(id: number, status: string) {
    setError("");
    setMessage("");

    try {
      const result = await apiRequest<{ claim: Claim }>(
        `/claims/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        }
      );

      setClaims((previous) =>
        previous.map((claim) =>
          claim.id === id ? result.claim : claim
        )
      );

      setMessage(`Claim status updated to ${status}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update claim.");
    }
  }

  const pendingCount = claims.filter(
    (claim) => claim.status === "Under Review"
  ).length;

  const approvedCount = claims.filter(
    (claim) => claim.status === "Approved"
  ).length;

  const rejectedCount = claims.filter(
    (claim) => claim.status === "Rejected"
  ).length;

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-blue-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm text-slate-500">InsureCore / Claims Review</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Claims Officer Dashboard
          </h1>
          <p className="mt-2 text-slate-500">
            Review claims and update settlement decisions.
          </p>
        </div>

        <section className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending Review</p>
            <p className="mt-3 text-3xl font-bold text-orange-600">{pendingCount}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Approved Claims</p>
            <p className="mt-3 text-3xl font-bold text-green-600">{approvedCount}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Rejected Claims</p>
            <p className="mt-3 text-3xl font-bold text-red-600">{rejectedCount}</p>
          </div>
        </section>

        {message && (
          <div className="mt-6 rounded-lg bg-green-100 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-lg bg-red-100 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">All Insurance Claims</h2>
              <p className="mt-1 text-sm text-slate-500">
                Review and manage submitted claims.
              </p>
            </div>

            <button
              onClick={loadClaims}
              className="rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          <div className="mt-6 space-y-5">
            {claims.map((claim) => (
              <div key={claim.id} className="rounded-xl border p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold">{claim.customer}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {claim.claimType} · {claim.policyNumber}
                    </p>
                  </div>

                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    claim.status === "Approved"
                      ? "bg-green-100 text-green-700"
                      : claim.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : claim.status === "Settled"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-orange-100 text-orange-700"
                  }`}>
                    {claim.status}
                  </span>
                </div>

                <div className="mt-4 rounded-lg bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Claim Amount</p>
                  <p className="mt-1 text-2xl font-bold">
                    ₹{claim.amount.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    {claim.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => updateStatus(claim.id, "Approved")}
                    disabled={claim.status === "Approved" || claim.status === "Settled"}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateStatus(claim.id, "Rejected")}
                    disabled={claim.status === "Rejected" || claim.status === "Settled"}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => updateStatus(claim.id, "Settled")}
                    disabled={claim.status !== "Approved"}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Mark Settled
                  </button>
                </div>
              </div>
            ))}

            {claims.length === 0 && (
              <p className="py-8 text-center text-slate-500">
                No claims available for review.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
