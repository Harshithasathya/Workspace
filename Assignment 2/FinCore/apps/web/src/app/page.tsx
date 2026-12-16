
const transactions = [
  {
    id: "TXN1001",
    name: "Amazon Payment",
    date: "16 Dec 2026",
    category: "Shopping",
    amount: "-₹2,499.00",
    status: "Completed",
  },
  {
    id: "TXN1002",
    name: "Salary Credit",
    date: "15 Dec 2026",
    category: "Income",
    amount: "+₹45,000.00",
    status: "Completed",
  },
  {
    id: "TXN1003",
    name: "Electricity Bill",
    date: "14 Dec 2026",
    category: "Utilities",
    amount: "-₹1,250.00",
    status: "Pending",
  },
  {
    id: "TXN1004",
    name: "Online Transfer",
    date: "13 Dec 2026",
    category: "Transfer",
    amount: "-₹3,000.00",
    status: "Failed",
  },
];

const quickActions = [
  { icon: "↗", title: "Send Money", description: "Transfer funds", href: "/transfer" },
  { icon: "+", title: "Add Money", description: "Add to wallet", href: "/wallet" },
  { icon: "♙", title: "Beneficiaries", description: "Manage contacts", href: "/beneficiaries" },
  { icon: "▤", title: "Statements", description: "View reports", href: "/transactions" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 bg-slate-950 p-6 text-white lg:block">
          <div className="text-2xl font-bold">
            Fin<span className="text-cyan-400">Core</span>
          </div>

          <p className="mt-2 text-xs text-slate-400">
            DIGITAL FINANCE PLATFORM
          </p>

          <nav className="mt-12 space-y-3">
            {[
              ["⌂", "Dashboard", "/"],
              ["▣", "My Wallet", "/wallet"],
              ["↗", "Transfers", "/transfer"],
              ["♙", "Beneficiaries", "/beneficiaries"],
              ["▤", "Transactions", "/transactions"],
              ["◉", "Disputes", "/disputes"],
              ["▧", "Reports", "/reports"],
              ["⚙", "Settings", "/settings"],
            ].map(([icon, label, href], index) => (
              <a
                key={label}
                href={href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                  index === 0
                    ? "bg-cyan-500 text-slate-950 font-semibold"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>{icon}</span>
                {label}
              </a>
            ))}
          </nav>

          <div className="mt-16 rounded-xl bg-slate-900 p-4">
            <p className="text-xs text-slate-400">Need assistance?</p>
            <p className="mt-2 text-sm font-semibold">FinCore Support</p>
            <a href="#support" className="mt-3 block text-sm text-cyan-400">
              Contact Support →
            </a>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b bg-white px-5 py-5 md:px-8">
            <div>
              <p className="text-sm text-slate-500">Customer Workspace</p>
              <h1 className="text-xl font-bold md:text-2xl">
                Welcome back, Harshitha!
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button aria-label="Notifications" className="rounded-full bg-slate-100 p-3">
                ♧
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-800">
                H
              </div>
            </div>
          </header>

          <div className="space-y-8 p-5 md:p-8">
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Demo environment: All balances and transactions shown are simulated.
              No real money is involved.
            </div>

            <section id="dashboard">
              <div className="mb-5">
                <h2 className="text-lg font-bold">Financial Overview</h2>
                <p className="text-sm text-slate-500">
                  Your wallet and account summary
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl bg-slate-950 p-6 text-white md:col-span-2">
                  <p className="text-sm text-slate-400">Total Wallet Balance</p>
                  <h3 className="mt-4 text-3xl font-bold">₹1,25,750.00</h3>
                  <p className="mt-3 text-xs text-cyan-400">
                    SIMULATED BALANCE
                  </p>
                  <div className="mt-8 flex justify-between text-sm">
                    <span>FinCore Digital Wallet</span>
                    <span>•••• 4829</span>
                  </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                  <p className="text-sm text-slate-500">Total Income</p>
                  <h3 className="mt-4 text-2xl font-bold text-green-600">
                    ₹65,000
                  </h3>
                  <p className="mt-3 text-xs text-slate-400">
                    This month · Demo data
                  </p>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                  <p className="text-sm text-slate-500">Total Expenses</p>
                  <h3 className="mt-4 text-2xl font-bold text-red-500">
                    ₹18,450
                  </h3>
                  <p className="mt-3 text-xs text-slate-400">
                    This month · Demo data
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-bold">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {quickActions.map((action) => (
                  <a
                    key={action.title}
                    href={action.href}
                    className="rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <span className="text-2xl text-cyan-600">
                      {action.icon}
                    </span>
                    <h3 className="mt-4 font-semibold">{action.title}</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {action.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            <section id="transactions" className="rounded-xl border bg-white p-5 shadow-sm md:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Recent Transactions</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Your latest financial activities
                  </p>
                </div>
                <a href="#reports" className="text-sm font-semibold text-cyan-700">
                  View all →
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="border-b bg-slate-50 text-slate-500">
                    <tr>
                      <th className="p-3">Transaction</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b last:border-0">
                        <td className="p-3 font-semibold">
                          {transaction.name}
                          <p className="mt-1 text-xs font-normal text-slate-400">
                            {transaction.id}
                          </p>
                        </td>
                        <td className="p-3 text-slate-500">
                          {transaction.date}
                        </td>
                        <td className="p-3">{transaction.category}</td>
                        <td className={`p-3 font-semibold ${
                          transaction.amount.startsWith("+")
                            ? "text-green-600"
                            : "text-slate-800"
                        }`}>
                          {transaction.amount}
                        </td>
                        <td className="p-3">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                            transaction.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : transaction.status === "Pending"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-red-100 text-red-700"
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <footer className="border-t py-5 text-center text-xs text-slate-500">
              FinCore © 2026 · Digital Finance Platform · Simulation Only
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
