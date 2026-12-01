import { NavLink } from 'react-router-dom';

const navItems = [
  { label: "All", to: "/" },
  { label: "Starred", to: "/starred" },
  { label: "Pending", to: "/pending" },
  { label: "Completed", to: "/completed" },
  { label: "Search", to: "/search" },
  { label: "Note", to: "/note" },
];

const NavBar = () => {
  return (
    <nav aria-label="Task views" className="w-full max-w-xl mx-auto mb-6">
      <div className="flex items-center justify-between gap-1.5 p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800/90 overflow-x-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex-1 text-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                isActive
                  ? "bg-indigo-600 text-white scale-[1.03] shadow-md shadow-indigo-600/35"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/70"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;