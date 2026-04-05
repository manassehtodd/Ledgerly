import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Topbar({ title = "Overview", subtitle }) {
  const { role, setRole } = useApp();
  const [darkMode, setDarkMode] = useState(false);

  const defaultSubtitle =
    subtitle ??
    new Date().toLocaleDateString("en-NG", { month: "long", year: "numeric" }) +
      " · All accounts";

  function toggleDarkMode() {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      setDarkMode(false);
    } else {
      html.classList.add("dark");
      setDarkMode(true);
    }
  }

  function toggleRole() {
    setRole((prev) => (prev === "admin" ? "viewer" : "admin"));
  }

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800 sticky top-0 z-10">
      {/* Title */}
      <div>
        <p className="text-[15px] font-semibold text-zinc-900 dark:text-white">{title}</p>
        <p className="text-[12px] text-zinc-400 mt-0.5">{defaultSubtitle}</p>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Role switcher — useful for demo/testing RBAC */}
        <button
          onClick={toggleRole}
          className={`text-[11px] font-medium px-3 py-1 rounded-full border transition-colors ${
            role === "admin"
              ? "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950 dark:text-teal-400 dark:border-teal-800"
              : "bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700"
          }`}
        >
          {role === "admin" ? "Admin" : "Viewer"}
        </button>

        {/* Avatar */}
        <div className="w-7 h-7 rounded-full bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-[11px] font-medium text-teal-700 dark:text-teal-400">
          JD
        </div>
      </div>
    </header>
  );
}