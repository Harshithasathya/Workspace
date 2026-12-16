
"use client";

import { useState } from "react";

const initialTransactions = [
  {
    id: "TXN1001",
    date: "16 Dec 2026",
    description: "Salary Credit",
    category: "Income",
    amount: 45000,
    status: "Success",
    type: "Credit",
  },
  {
    id: "TXN1002",
    date: "15 Dec 2026",
    description: "Rahul Kumar",
    category: "Transfer",
    amount: 2500,
    status: "Success",
    type: "Debit",
  },
  {
    id: "TXN1003",
    date: "14 Dec 2026",
    description: "Online Shopping",
    category: "Shopping",
    amount: 3200,
    status: "Success",
    type: "Debit",
  },
  {
    id: "TXN1004",
    date: "13 Dec 2026",
    description: "Electricity Bill",
    category: "Bills",
    amount: 1800,
    status: "Pending",
    type: "Debit",
  },
  {
    id: "TXN1005",
    date: "12 Dec 2026",
    description: "Priya Sharma",
    category: "Transfer",
    amount: 1500,
    status: "Failed",
    type: "Debit",
  },
];

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredTransactions = initialTransactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(search.toLowerCase()) ||
      txn.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || txn.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10 text-gray-800">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Transaction History</h1>
          <p className="text-gray-500 mt-2">
            View and track your wallet transactions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Total Transactions</p>
            <h2 className="text-2xl font-bold mt-2">
              {initialTransactions.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Money Received</p>
            <h2 className="text-2xl font-bold text-green-600 mt-2">
              +₹45,000
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Money Sent</p>
            <h2 className="text-2xl font-bold text-red-500 mt-2">
              -₹9,000
            </h2>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">

          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

            <input
              type="text"
              placeholder="Search by transaction ID or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 w-full md:w-96 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3"
            >
              <option value="All">All Transactions</option>
              <option value="Credit">Money Received</option>
              <option value="Debit">Money Sent</option>
            </select>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4 px-3">Transaction ID</th>
                  <th className="py-4 px-3">Date</th>
                  <th className="py-4 px-3">Description</th>
                  <th className="py-4 px-3">Category</th>
                  <th className="py-4 px-3">Amount</th>
                  <th className="py-4 px-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-3 font-medium">{txn.id}</td>
                    <td className="py-4 px-3">{txn.date}</td>
                    <td className="py-4 px-3">{txn.description}</td>
                    <td className="py-4 px-3">{txn.category}</td>
                    <td className={`py-4 px-3 font-semibold ${
                      txn.type === "Credit"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}>
                      {txn.type === "Credit" ? "+" : "-"}₹
                      {txn.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="py-4 px-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        txn.status === "Success"
                          ? "bg-green-100 text-green-700"
                          : txn.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No transactions found.
              </p>
            )}

          </div>
        </div>

      </div>
    </main>
  );
}
