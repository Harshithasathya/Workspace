
const stats = [
  { title: "Total Patients", value: "1,248", detail: "+12 this week" },
  { title: "Today's Appointments", value: "36", detail: "8 appointments pending" },
  { title: "Available Doctors", value: "18", detail: "Across 6 departments" },
  { title: "Pending Lab Reports", value: "09", detail: "Requires attention" },
];

const appointments = [
  { patient: "Aarav Sharma", doctor: "Dr. Priya Kumar", time: "09:30 AM", department: "Cardiology", status: "Confirmed" },
  { patient: "Diya Raj", doctor: "Dr. Arun Kumar", time: "10:00 AM", department: "Neurology", status: "Waiting" },
  { patient: "Rohan Das", doctor: "Dr. Meera Shah", time: "10:30 AM", department: "General Medicine", status: "Confirmed" },
  { patient: "Ananya Rao", doctor: "Dr. Karthik S", time: "11:00 AM", department: "Orthopedics", status: "Cancelled" },
];

const menuItems = [
  { name: "Dashboard", path: "/" },
  { name: "Patients", path: "/patients" },
  { name: "Appointments", path: "/appointments" },
  { name: "Doctors", path: "/doctors" },
  { name: "Departments", path: "/departments" },
  { name: "Encounters", path: "/encounters" },
  { name: "Prescriptions", path: "/prescriptions" },
  { name: "Laboratory", path: "/laboratory" },
  { name: "Billing", path: "/billing" },
  { name: "Reports", path: "/reports" },
  { name: "Settings", path: "/settings" },
];

const quickActions = [
  { name: "Register Patient", path: "/patients" },
  { name: "Book Appointment", path: "/appointments" },
  { name: "View Patients", path: "/patients" },
  { name: "Manage Staff", path: "/doctors" },
  { name: "Lab Reports", path: "/laboratory" },
  { name: "Billing", path: "/billing" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 bg-slate-900 p-6 text-white md:block">
          <h1 className="text-2xl font-bold text-teal-400">
            MediCore
          </h1>

          <p className="mt-1 text-xs text-slate-400">
            Hospital Management System
          </p>

          <nav className="mt-10 space-y-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className={`block rounded-lg px-4 py-3 text-sm transition ${
                  item.name === "Dashboard"
                    ? "bg-teal-600 font-semibold text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="mt-12 rounded-xl bg-slate-800 p-4">
            <p className="text-sm font-semibold">Admin Portal</p>
            <p className="mt-1 text-xs text-slate-400">
              Demo administrator account
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-5">
            <div>
              <h2 className="text-xl font-bold">
                Hospital Dashboard
              </h2>
              <p className="text-sm text-slate-500">
                Welcome to MediCore administration
              </p>
            </div>

            <div className="rounded-lg bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700">
              Administrator
            </div>
          </header>

          <div className="p-6">

            {/* Overview */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                A summary of hospital activities using synthetic demo data.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-xl border bg-white p-5 shadow-sm"
                >
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <p className="mt-3 text-3xl font-bold">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs text-teal-700">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Appointments and Quick Actions */}
            <div className="mt-8 grid gap-6 xl:grid-cols-3">

              {/* Appointments Table */}
              <div className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-bold">
                    Today's Appointments
                  </h3>

                  <a
                    href="/appointments"
                    className="text-sm text-teal-700 hover:underline"
                  >
                    View all
                  </a>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead>
                      <tr className="border-b text-slate-500">
                        <th className="py-3">Patient</th>
                        <th>Doctor</th>
                        <th>Time</th>
                        <th>Department</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {appointments.map((appointment) => (
                        <tr
                          key={appointment.patient}
                          className="border-b last:border-0"
                        >
                          <td className="py-4 font-medium">
                            {appointment.patient}
                          </td>

                          <td>{appointment.doctor}</td>
                          <td>{appointment.time}</td>
                          <td>{appointment.department}</td>

                          <td>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                              {appointment.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-xl border bg-white p-5 shadow-sm">
                <h3 className="mb-4 font-bold">
                  Quick Actions
                </h3>

                <div className="space-y-3">
                  {quickActions.map((action) => (
                    <a
                      key={action.name}
                      href={action.path}
                      className="block w-full rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium transition hover:border-teal-500 hover:bg-teal-50"
                    >
                      + {action.name}
                    </a>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer */}
            <p className="mt-8 text-center text-xs text-slate-400">
              MediCore Healthcare Platform | Synthetic data for demonstration only
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}
