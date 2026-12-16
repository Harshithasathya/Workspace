
"use client";

import { useState } from "react";

export default function WalletPage() {
  const [balance, setBalance] = useState(125750);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  function addMoney(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0 || value > 50000) {
      setMessage("Enter an amount between ₹1 and ₹50,000.");
      return;
    }

    setBalance((previous) => previous + value);
    setAmount("");
    setMessage(`₹${value.toLocaleString("en-IN")} added successfully (simulation).`);
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <a href="/" className="text-sm text-cyan-700">
          ← Back to Dashboard
        </a>

        <div>
          <h1 className="text-3xl font-bold">My Wallet</h1>
          <p className="mt-2 text-slate-500">
            Manage your simulated digital wallet.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-950 p-8 text-white shadow-lg">
          <p className="text-sm text-slate-400">Available Balance</p>
          <h2 className="mt-4 text-4xl font-bold">
            ₹{balance.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </h2>
          <p className="mt-5 text-xs text-cyan-400">
            FINCORE DIGITAL WALLET · DEMO ACCOUNT
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Account ending in 4829
          </p>
        </div>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Add Money</h2>
          <p className="mt-2 text-sm text-slate-500">
            Add simulated funds to your wallet. No real payment is processed.
          </p>

          <form onSubmit={addMoney} className="mt-6 space-y-4">
            <label className="block text-sm font-medium">
              Amount (₹)
              <input
                type="number"
                min="1"
                max="50000"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <button
              type="submit"
              className="rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
            >
              Add Simulated Funds
            </button>
          </form>

          {message && (
            <p role="status" className="mt-4 text-sm text-cyan-700">
              {message}
            </p>
          )}
        </section>

        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          This is a frontend simulation. Wallet balances are temporary and
          reset when the page is refreshed. Backend ledger integration
          will be implemented later.
        </div>
      </div>
    </main>
  );
}
