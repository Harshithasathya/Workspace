
"use client";

import { useState } from "react";

type Beneficiary = {
  id: number;
  name: string;
  account: string;
  bank: string;
};

export default function BeneficiariesPage() {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    {
      id: 1,
      name: "Rahul Kumar",
      account: "XXXX1234",
      bank: "State Bank of India",
    },
    {
      id: 2,
      name: "Priya Sharma",
      account: "XXXX5678",
      bank: "HDFC Bank",
    },
  ]);

  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [bank, setBank] = useState("");
  const [error, setError] = useState("");

  function addBeneficiary(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !account.trim() || !bank.trim()) {
      setError("Please complete all fields.");
      return;
    }

    if (!/^\d{8,18}$/.test(account)) {
      setError("Account number must contain 8–18 digits.");
      return;
    }

    setBeneficiaries((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        account: "XXXX" + account.slice(-4),
        bank: bank.trim(),
      },
    ]);

    setName("");
    setAccount("");
    setBank("");
    setError("");
  }

  function removeBeneficiary(id: number) {
    setBeneficiaries((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <a href="/" className="text-sm text-cyan-700">
            ← Back to Dashboard
          </a>
          <h1 className="mt-4 text-3xl font-bold">Beneficiary Management</h1>
          <p className="mt-2 text-slate-500">
            Manage your saved payment recipients.
          </p>
        </div>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Add New Beneficiary</h2>

          <form onSubmit={addBeneficiary} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Beneficiary Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full rounded-lg border p-3 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Account Number (8–18 digits)
              </label>
              <input
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                inputMode="numeric"
                placeholder="Enter account number"
                className="w-full rounded-lg border p-3 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Bank Name
              </label>
              <input
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                placeholder="Enter bank name"
                className="w-full rounded-lg border p-3 outline-none focus:border-cyan-500"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
            >
              + Add Beneficiary
            </button>
          </form>
        </section>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">
            Saved Beneficiaries ({beneficiaries.length})
          </h2>

          <div className="mt-5 space-y-4">
            {beneficiaries.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.bank}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Account: {item.account}
                  </p>
                </div>

                <button
                  onClick={() => removeBeneficiary(item.id)}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            ))}

            {beneficiaries.length === 0 && (
              <p className="py-6 text-center text-slate-500">
                No beneficiaries added yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
