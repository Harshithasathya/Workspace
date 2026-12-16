
const projects = [
  { name: "AI Research Platform", category: "Development", progress: 75, status: "In Progress", color: "bg-blue-500" },
  { name: "Customer Analytics", category: "Data Analytics", progress: 45, status: "In Progress", color: "bg-purple-500" },
  { name: "Website Redesign", category: "Design", progress: 90, status: "Almost Done", color: "bg-green-500" },
  { name: "Mobile Application", category: "Development", progress: 25, status: "In Progress", color: "bg-orange-500" },
];

const activities = [
  { name: "Priya Sharma", action: "completed a task", task: "API Documentation", time: "10 minutes ago" },
  { name: "Rahul Kumar", action: "created a project", task: "Mobile Application", time: "1 hour ago" },
  { name: "Ananya Raj", action: "updated a milestone", task: "UI Design", time: "3 hours ago" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-col bg-slate-950 p-6 text-white md:flex">
          <h1 className="text-2xl font-bold tracking-tight">
            Work<span className="text-blue-400">Sphere</span>
          </h1>
          <p className="mt-2 text-xs text-slate-400">PROJECT MANAGEMENT</p>

          <nav className="mt-12 space-y-3">
            <a href="#" className="block rounded-lg bg-blue-600 px-4 py-3 font-medium">Dashboard</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">Projects</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">My Tasks</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">Team Members</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">Milestones</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">Analytics</a>
            <a href="#" className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800">Settings</a>
          </nav>

          <div className="mt-auto rounded-xl bg-slate-900 p-4">
            <p className="font-semibold">Need help?</p>
            <p className="mt-1 text-sm text-slate-400">Contact your workspace administrator.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 md:px-10">
            <div>
              <p className="text-sm text-slate-500">Workspace / Overview</p>
              <h2 className="mt-1 text-2xl font-bold">Dashboard</h2>
            </div>
            <div className="flex items-center gap-3">
              <button aria-label="Notifications" className="rounded-lg border border-slate-200 px-4 py-2">🔔</button>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">H</div>
                <div>
                  <p className="text-sm font-semibold">Harshitha</p>
                  <p className="text-xs text-slate-500">Project Manager</p>
                </div>
              </div>
            </div>
          </header>

          <div className="space-y-8 p-6 md:p-10">
            <div>
              <h3 className="text-xl font-bold">Welcome back, Harshitha!</h3>
              <p className="mt-1 text-slate-500">Here is what's happening in your workspace today.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Total Projects", value: "24", detail: "Across your workspace" },
                { label: "Active Tasks", value: "86", detail: "Tasks in progress" },
                { label: "Team Members", value: "18", detail: "Collaborating together" },
                { label: "Completed Tasks", value: "142", detail: "Successfully delivered" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-3 text-3xl font-bold">{item.value}</p>
                  <p className="mt-2 text-xs text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Recent Projects</h3>
                    <p className="text-sm text-slate-500">Track your ongoing work</p>
                  </div>
                  <button className="text-sm font-semibold text-blue-600">View all</button>
                </div>

                <div className="space-y-6">
                  {projects.map((project) => (
                    <div key={project.name}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-semibold">{project.name}</p>
                          <p className="text-sm text-slate-500">{project.category}</p>
                        </div>
                        <span className="text-sm text-slate-500">{project.status}</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${project.color}`} style={{ width: `${project.progress}%` }} />
                      </div>
                      <p className="mt-1 text-right text-xs text-slate-500">{project.progress}% complete</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold">Recent Activity</h3>
                <p className="mb-6 text-sm text-slate-500">Latest workspace updates</p>
                <div className="space-y-6">
                  {activities.map((activity) => (
                    <div key={activity.name + activity.task} className="border-l-2 border-blue-200 pl-4">
                      <p className="text-sm font-semibold">{activity.name}</p>
                      <p className="mt-1 text-sm text-slate-600">{activity.action}</p>
                      <p className="text-sm text-blue-600">{activity.task}</p>
                      <p className="mt-1 text-xs text-slate-400">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
