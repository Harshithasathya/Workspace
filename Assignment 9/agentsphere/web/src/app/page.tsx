
"use client";

import Link from "next/link";
import {
  Bot,
  Building2,
  LayoutDashboard,
  FileText,
  Wrench,
  Database,
  Activity,
  Settings,
  ShieldCheck,
  CreditCard
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Organizations", href: "/organizations", icon: Building2 },
  { name: "AI Agents", href: "/agents", icon: Bot },
  { name: "Prompt Versions", href: "/prompts", icon: FileText },
  { name: "Tool Registry", href: "/tools", icon: Wrench },
  { name: "Knowledge Sources", href: "/knowledge", icon: Database },
  { name: "Execution Traces", href: "/executions", icon: Activity },
  { name: "Approvals", href: "/approvals", icon: ShieldCheck },
  { name: "Usage & Billing", href: "/usage", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings }
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <aside className="w-64 shrink-0 border-r border-slate-800 bg-slate-900 p-5">
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-500 p-2 text-slate-950">
            <Bot size={25} />
          </div>
          <div>
            <h1 className="text-xl font-bold">AgentSphere</h1>
            <p className="text-xs text-slate-400">AI Automation Platform</p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-cyan-400"
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 rounded-xl border border-slate-700 bg-slate-950 p-4">
          <p className="text-sm font-semibold">Demo Organization</p>
          <p className="mt-1 text-xs text-slate-400">Free Plan</p>
          <span className="mt-3 inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            Active
          </span>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Welcome to</p>
            <h2 className="mt-1 text-3xl font-bold">AgentSphere Dashboard</h2>
            <p className="mt-2 text-slate-400">
              Manage your AI agents, tools, knowledge and workflows.
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-emerald-400">
            System Online
          </div>
        </header>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Organizations", value: "Manage", icon: Building2, href: "/organizations" },
            { label: "AI Agents", value: "Manage", icon: Bot, href: "/agents" },
            { label: "Prompt Versions", value: "Manage", icon: FileText, href: "/prompts" },
            { label: "Tool Registry", value: "Manage", icon: Wrench, href: "/tools" }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500"
              >
                <Icon className="mb-4 text-cyan-400" size={27} />
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-2 text-xl font-semibold">{item.value}</p>
                <p className="mt-3 text-sm text-cyan-400">Open module →</p>
              </Link>
            );
          })}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-3 text-lg font-semibold">Platform Modules</h3>
          <p className="text-sm leading-7 text-slate-400">
            Agent Builder · Prompt Management · Tool Registry · Knowledge
            Ingestion · Knowledge Retrieval · Execution Traces · Provider
            Gateway · Usage Limits · Human Approval · Billing Simulation
          </p>
        </section>
      </main>
    </div>
  );
}
