
"use client";

import { useState } from "react";

const monthlyData = [
  { month: "Jul", income: 35000, expense: 18000 },
  { month: "Aug", income: 42000, expense: 22000 },
  { month: "Sep", income: 38000, expense: 25000 },
  { month: "Oct", income: 50000, expense: 28000 },
  { month: "Nov", income: 45000, expense: 20000 },
  { month: "Dec", income: 55000, expense: 30000 },
];

const categories = [
  { name: "Shopping", amount: 12000, color: "bg-blue-500" },
  { name: "Food", amount: 8000, color: "bg-green-500" },
  { name: "Bills", amount: 6000, color: "bg-yellow-500" },
  { name: "Transfers", amount: 9000, color: "bg-purple-500" },
  { name: "Others", amount: 5000, color: "bg-pink-500" },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState("6 Months");

  const totalIncome = monthlyData.reduce(
    (sum, item) => sum + item.income,
    0
  );

  const totalExpense = monthlyData.reduce(
    (sum, item) => sum + item.expense,
    0
  );

  const maxAmount = Math.max(
    ...monthlyData.flatMap((item) => [item.income, item.expense])
  );

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10 text-gray-800">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-gray-500 mt-2">
              Understand your wallet activity and spending patterns.
            </p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-4 py-3"
          >
            <option>6 Months</option>
            <option>3 Months</option>
            <option>1 Month</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Income</p>
            <h2 className="text-2xl font-bold text-green-600 mt-2">
              ₹{totalIncome.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Expenses</p>
            <h2 className="text-2xl font-bold text-red-500 mt-2">
              ₹{totalExpense.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Net Savings</p>
            <h2 className="text-2xl font-bold text-blue-600 mt-2">
              ₹{(totalIncome - totalExpense).toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-6">
            Monthly Income vs Expenses
          </h2>

          <div className="flex gap-5 text-sm mb-6">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              Income
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              Expenses
            </span>
          </div>

          <div className="space-y-5">
            {monthlyData.map((item) => (
              <div key={item.month}>
                <p className="font-medium mb-2">{item.month} 2026</p>

                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs w-16 text-gray-500">Income</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-4">
                      <div
                        className="bg-green-500 h-4 rounded-full"
                        style={{
                          width: `${(item.income / maxAmount) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs w-20 text-right">
                      ₹{item.income.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs w-16 text-gray-500">Expense</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-4">
                      <div
                        className="bg-red-500 h-4 rounded-full"
                        style={{
                          width: `${(item.expense / maxAmount) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs w-20 text-right">
                      ₹{item.expense.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Expense by Category</h2>

          <div className="space-y-5">
            {categories.map((category) => (
              <div key={category.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{category.name}</span>
                  <span className="text-gray-600">
                    ₹{category.amount.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="h-3 bg-gray-100 rounded-full">
                  <div
                    className={`${category.color} h-3 rounded-full`}
                    style={{
                      width: `${(category.amount / 40000) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
