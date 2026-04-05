import { useApp } from "../context/AppContext";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

export default function Dropdown() {
  const { role, setRole } = useApp(); // use global role from context

  return (
    <Menu as="div" className="relative inline-block text-left min-w-full">
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring-1 inset-ring-white/5 hover:bg-white/20">
        {role === "admin" ? "Admin" : "User"} {/* show current role */}
        <ChevronDownIcon className="-mr-1 h-5 w-5 text-gray-400" />
      </MenuButton>

      <MenuItems className="z-10 mt-2 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10">
        <div className="py-1">
          {["admin", "user"].map((r) => (
            <MenuItem key={r}>
              {({ active }) => (
                <button
                  onClick={() => setRole(r)} // update global role
                  className={`block w-full text-left px-4 py-2 text-sm text-gray-300 ${
                    active ? "bg-white/5 text-white" : ""
                  }`}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              )}
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  );
}

