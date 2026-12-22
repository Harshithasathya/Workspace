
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

interface Policy {
  id: number;
  customer: string;
  policyNumber: string;
  product: string;
}

export default function ClaimsPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [customer, setCustomer] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [claimType, setClaimType] = useState("Medical");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<Claim[]>("/claims")
      .then(setClaims)
      .catch(() => setError("Unable to load claims."));

    apiRequest<Policy[]>("/policies")
      .then(setPolicies)
      .catch(() => setError("Unable to load policies."));
  }, []);

  async function submitClaim(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const result = await apiRequest<{ claim: Claim }>("/claims", {
        method: "POST",
        body: JSON.stringify({
          customer,
          policyNumber,
          claimType,
          amount: Number(amount),
          description,
        }),
      });

      setClaims((previous) => [...previous, result.claim]);
      setCustomer("");
      setPolicyNumber("");
      setAmount("");
      setDescription("");
      setMessage("Your claim has been submitted successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit claim.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-blue-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm text-slate-500">InsureCore / Claims</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Claims Management
          </h1>
          <p className="mt-2 text-slate-500">
            Submit and track insurance claims.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <form onSubmit={submitClaim} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Submit New Claim</h2>

            <label className="mt-5 block text-sm font-medium">Customer Name</label>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Enter customer name"
              className="mt-2 w-full rounded-lg border p-3"
            />

            <label className="mt-5 block text-sm font-medium">Policy Number</label>
            <select
              required
              value={policyNumber}
              onChange={(e) => setPolicyNumber(e.target.value)}
              className="mt-2 w-full rounded-lg border bg-white p-3"
            >
              <option value="">Select policy</option>
              {policies.map((policy) => (
                <option key={policy.id} value={policy.policyNumber}>
                  {policy.policyNumber} - {policy.product}
                </option>
              ))}
            </select>

            <label className="mt-5 block text-sm font-medium">Claim Type</label>
            <select
              value={claimType}
              onChange={(e) => setClaimType(e.target.value)}
              className="mt-2 w-full rounded-lg border bg-white p-3"
            >
              <option>Medical</option>
              <option>Vehicle Damage</option>
              <option>Travel Emergency</option>
              <option>Life Insurance</option>
              <option>Other</option>
            </select>

            <label className="mt-5 block text-sm font-medium">Claim Amount (₹)</label>
            <input
              required
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter claim amount"
              className="mt-2 w-full rounded-lg border p-3"
            />

            <label className="mt-5 block text-sm font-medium">Description</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the claim"
              rows={3}
              className="mt-2 w-full rounded-lg border p-3"
            />

            {message && <p className="mt-4 text-sm text-green-700">{message}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
            >
              Submit Claim
            </button>
          </form>

          <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-xl font-bold">Claim Records</h2>
            <p className="mt-1 text-sm text-slate-500">
              Track submitted insurance claims.
            </p>

            <div className="mt-5 space-y-4">
              {claims.map((claim) => (
                <div key={claim.id} className="rounded-xl border p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{claim.customer}</h3>
                      <p className="mt-1 text-sm text-slate-500">{claim.claimType}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      claim.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : claim.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-orange-100 text-orange-700"
                    }`}>
                      {claim.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm">
                    <p>Policy: <strong>{claim.policyNumber}</strong></p>
                    <p>Claim Amount: <strong>₹{claim.amount.toLocaleString("en-IN")}</strong></p>
                    <p className="text-slate-600">{claim.description}</p>
                  </div>
                </div>
              ))}

              {claims.length === 0 && (
                <p className="py-8 text-center text-slate-500">
                  No claims submitted yet.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
