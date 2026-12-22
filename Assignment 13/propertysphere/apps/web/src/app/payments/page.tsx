
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Lease {
  id: number;
  tenantName: string;
  monthlyRent: number;
  status: string;
}

interface Payment {
  id: number;
  leaseId: number;
  tenantName: string;
  amount: number;
  paymentType: string;
  status: string;
  date: string;
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [leases, setLeases] = useState<Lease[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    leaseId: "",
    tenantName: "",
    amount: "",
    paymentType: "Rent",
  });

  async function loadData() {
    try {
      const [paymentData, leaseData] = await Promise.all([
        apiRequest<Payment[]>("/payments"),
        apiRequest<Lease[]>("/leases"),
      ]);

      setPayments(paymentData);
      setLeases(leaseData);
    } catch {
      setError("Unable to load payment details. Check the backend connection.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function recordPayment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest<Payment>("/payments", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        leaseId: "",
        tenantName: "",
        amount: "",
        paymentType: "Rent",
      });

      await loadData();
      alert("Payment recorded successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to record payment.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mb-2 mt-5 text-3xl font-bold text-slate-900">
          Rent & Payments
        </h1>
        <p className="mb-8 text-slate-500">
          Record rental payments and security deposits.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Record a Payment
          </h2>

          <form onSubmit={recordPayment} className="grid gap-4 md:grid-cols-2">
            <select
              required
              className="rounded-lg border p-3"
              value={form.leaseId}
              onChange={(e) => {
                const selectedLease = leases.find(
                  (lease) => lease.id === Number(e.target.value)
                );

                setForm({
                  ...form,
                  leaseId: e.target.value,
                  tenantName: selectedLease?.tenantName || "",
                  amount: selectedLease?.monthlyRent.toString() || "",
                });
              }}
            >
              <option value="">Select Lease</option>
              {leases.map((lease) => (
                <option key={lease.id} value={lease.id}>
                  {lease.tenantName} - Lease #{lease.id}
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

            <input
              required
              type="number"
              min="1"
              placeholder="Payment amount (₹)"
              className="rounded-lg border p-3"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            <select
              className="rounded-lg border p-3"
              value={form.paymentType}
              onChange={(e) => setForm({ ...form, paymentType: e.target.value })}
            >
              <option value="Rent">Monthly Rent</option>
              <option value="Deposit">Security Deposit</option>
            </select>

            <button
              type="submit"
              disabled={leases.length === 0}
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 md:col-span-2"
            >
              Record Payment
            </button>
          </form>

          {leases.length === 0 && (
            <p className="mt-3 text-sm text-amber-700">
              Create a lease before recording a payment.
            </p>
          )}
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Payment History ({payments.length})
          </h2>

          {payments.length === 0 ? (
            <p className="text-slate-500">No payments recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-5"
                >
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {payment.tenantName}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {payment.paymentType} · Lease #{payment.leaseId}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(payment.date).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold text-green-700">
                      ₹{payment.amount.toLocaleString("en-IN")}
                    </p>
                    <span className="text-xs font-semibold text-green-600">
                      {payment.status}
                    </span>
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
