import { NavLink } from "react-router-dom";
import Dropdown from "./Dropdown";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    to: "/",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Transactions",
    to: "/transactions",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <path d="M2 4h12M2 8h12M2 12h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function NavBar() {
  return (
    <aside className=" sideBar flex flex-col min-h-screen h-full bg-white dark:bg-zinc-900 border-r border-zinc-100 dark:border-zinc-800">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-zinc-100 dark:border-zinc-800">
        <p className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-white">
          Ledgerly
        </p>
        <p className="text-[11px] text-zinc-400 mt-0.5">Finance Dashboard</p>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col mt-3 px-2">
        <span className="px-3 py-2 text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-600">
          Main
        </span>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-colors ${
                isActive
                  ? "bg-teal-50 text-teal-700 font-medium dark:bg-teal-950 dark:text-teal-400"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* DropDown */}
      <div className="mt-auto px-3 pt-4 pb-2 border-b border-zinc-100 dark:border-zinc-800">
        <Dropdown />
      </div>
    </aside>
  );
}
