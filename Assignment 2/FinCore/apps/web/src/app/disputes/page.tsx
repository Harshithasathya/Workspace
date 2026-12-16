
"use client";

import { useState } from "react";

type Dispute = {
  id: string;
  transactionId: string;
  reason: string;
  description: string;
  date: string;
  status: string;
};

export default function DisputesPage() {
  const [disputes, setDisputes] = useState<Dispute[]>([
    {
      id: "DSP1001",
      transactionId: "TXN1003",
      reason: "Incorrect Amount",
      description: "The amount charged was incorrect.",
      date: "15 Dec 2026",
      status: "Under Review",
    },
  ]);

  const [transactionId, setTransactionId] = useState("");
  const [reason, setReason] = useState("Incorrect Amount");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function submitDispute(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!transactionId.trim() || !description.trim()) {
      setMessage("Please fill in all the required fields.");
      return;
    }

    const newDispute: Dispute = {
      id: `DSP${Date.now().toString().slice(-6)}`,
      transactionId: transactionId.trim(),
      reason,
      description: description.trim(),
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Submitted",
    };

    setDisputes((previous) => [newDispute, ...previous]);
    setTransactionId("");
    setDescription("");
    setMessage("Your dispute has been submitted successfully.");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10 text-gray-800">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dispute Management</h1>
          <p className="text-gray-500 mt-2">
            Report transaction issues and track your complaints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Disputes</p>
            <h2 className="text-3xl font-bold mt-2">{disputes.length}</h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Under Review</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {disputes.filter((d) => d.status === "Under Review").length}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Submitted</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {disputes.filter((d) => d.status === "Submitted").length}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-5">Raise a New Dispute</h2>

          <form onSubmit={submitDispute} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Transaction ID
              </label>
              <input
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="Example: TXN1001"
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Dispute Reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
              >
                <option>Incorrect Amount</option>
                <option>Unauthorized Transaction</option>
                <option>Duplicate Transaction</option>
                <option>Failed Transaction</option>
                <option>Refund Not Received</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the issue with your transaction..."
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Submit Dispute
            </button>

            {message && (
              <p className="text-sm text-blue-700">{message}</p>
            )}
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-5">My Disputes</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4 px-3">Dispute ID</th>
                  <th className="py-4 px-3">Transaction ID</th>
                  <th className="py-4 px-3">Reason</th>
                  <th className="py-4 px-3">Date</th>
                  <th className="py-4 px-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {disputes.map((dispute) => (
                  <tr key={dispute.id} className="border-b">
                    <td className="py-4 px-3 font-medium">{dispute.id}</td>
                    <td className="py-4 px-3">{dispute.transactionId}</td>
                    <td className="py-4 px-3">{dispute.reason}</td>
                    <td className="py-4 px-3">{dispute.date}</td>
                    <td className="py-4 px-3">
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {dispute.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}
