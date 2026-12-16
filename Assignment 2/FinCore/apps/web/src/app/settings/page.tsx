
"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("Harshitha");
  const [email, setEmail] = useState("harshitha@example.com");
  const [phone, setPhone] = useState("9876543210");
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [theme, setTheme] = useState("Light");
  const [message, setMessage] = useState("");

  function saveSettings(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Your settings have been saved successfully.");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10 text-gray-800">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-gray-500 mt-2">
            Manage your profile, preferences and security settings.
          </p>
        </div>

        <form onSubmit={saveSettings} className="space-y-8">

          {/* Profile Settings */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Profile Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  required
                />
              </div>
            </div>
          </section>

          {/* Notification Settings */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Notifications</h2>

            <label className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-gray-500">
                  Receive updates about your wallet activity.
                </p>
              </div>

              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-5 h-5"
              />
            </label>

            <label className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">Email Alerts</p>
                <p className="text-sm text-gray-500">
                  Receive transaction updates through email.
                </p>
              </div>

              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-5 h-5"
              />
            </label>
          </section>

          {/* Appearance Settings */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Appearance</h2>

            <label className="block text-sm font-medium mb-2">
              Theme
            </label>

            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-3"
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
          </section>

          {/* Security Settings */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-4">Security</h2>

            <div className="flex justify-between items-center py-3">
              <div>
                <p className="font-medium">Password</p>
                <p className="text-sm text-gray-500">
                  Manage your account password.
                </p>
              </div>

              <span className="text-sm text-blue-600 font-medium">
                Password management coming soon
              </span>
            </div>

            <div className="flex justify-between items-center py-3 border-t">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">
                  Additional account security.
                </p>
              </div>

              <span className="text-sm text-gray-500">
                Not configured
              </span>
            </div>
          </section>

          <div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
            >
              Save Settings
            </button>

            {message && (
              <p className="text-green-600 mt-3 text-sm">{message}</p>
            )}
          </div>

        </form>
      </div>
    </main>
  );
}
