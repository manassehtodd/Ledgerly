import { useApp } from "../context/AppContext";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

const ROLES = ["admin", "viewer"];

function formatRole(role) {
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export default function Dropdown() {
  const { role, setRole } = useApp();

  return (
    <Menu as="div" className="relative w-full inline-block text-left">
      <MenuButton
        className={`
          inline-flex items-center w-full justify-center gap-x-1.5 rounded-md
          bg-white/10 px-3 py-2 text-sm font-semibold text-white
          ring-1 ring-inset ring-white/15 hover:bg-white/20
          transition-colors duration-150
        `}
      >
        {formatRole(role)}
        <ChevronDownIcon className="-mr-0.5 h-4 w-4 text-gray-400" aria-hidden="true" />
      </MenuButton>

      <MenuItems
        anchor="bottom end"
        className={`
          absolute right-0 z-50 mt-2 w-40 origin-top-right
          rounded-md bg-gray-800
          ring-1 ring-inset ring-white/10
          shadow-lg shadow-black/30
          focus:outline-none
        `}
      >
        <div className="py-1">
          {ROLES.map((r) => (
            <MenuItem key={r}>
              {({ active, close }) => (
                <button
                  onClick={() => { setRole(r); close(); }}
                  className={`
                    flex w-full items-center gap-2 px-4 py-2 text-sm
                    transition-colors duration-100
                    ${active ? "bg-white/10 text-white" : "text-gray-300"}
                    ${role === r ? "font-semibold text-white" : ""}
                  `}
                >
                  {/* Active role indicator dot */}
                  <span
                    className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                      role === r ? "bg-teal-400" : "bg-transparent"
                    }`}
                  />
                  {formatRole(r)}
                </button>
              )}
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  );
}