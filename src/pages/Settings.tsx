import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@email.com");

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <h1 className="text-2xl font-semibold text-primary">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Manage your account preferences
        </p>
      </div>

      {/* PROFILE */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md space-y-4">
        <h2 className="text-primary font-semibold">Profile</h2>

        <div>
          <label className="text-sm text-gray-500 dark:text-gray-400">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 outline-none"
          />
        </div>

        <div>
          <label className="text-sm text-gray-500 dark:text-gray-400">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 outline-none"
          />
        </div>

        <button className="mt-2 px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90 transition">
          Save Changes
        </button>
      </div>

      {/* APPEARANCE */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md flex items-center justify-between">
        <div>
          <h2 className="text-primary font-semibold">Dark Mode</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Toggle dark/light theme
          </p>
        </div>

        <button
          onClick={toggleDarkMode}
          className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-primary/20 text-gray-700 dark:text-primary hover:bg-gray-200 dark:hover:bg-primary/30 transition"
        >
          {darkMode ? "ON" : "OFF"}
        </button>
      </div>

      {/* SECURITY */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md space-y-3">
        <h2 className="text-primary font-semibold">Security</h2>

        <button className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition text-left">
          Change Password
        </button>

        <button className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition text-left">
          Enable 2FA
        </button>
      </div>
    </div>
  );
}
