import { NavLink } from "react-router-dom";

export default function Header({ dark, toggleDark }) {
  const navLinkClass = ({ isActive }) =>
    `
      px-4 py-2 rounded-full
      transition-all duration-300 ease-out
      ${
        isActive
          ? "bg-black text-white dark:bg-white dark:text-black"
          : "text-gray-700 dark:text-gray-300"
      }
      hover:bg-gray-200 dark:hover:bg-gray-700
      hover:scale-105 hover:-translate-y-0.5
    `;

  return (
    <header className="sticky top-0 z-20 bg-[#f3efe9]/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <NavLink to="/" end className="text-xl font-semibold tracking-wide">
          InteriorWorks
        </NavLink>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-4">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleDark}
            className="px-3 py-1 border rounded-full text-sm transition hover:scale-105"
          >
            {dark ? "Light" : "Dark"}
          </button>

          {/* Sign In */}
          <NavLink
            to="/signin"
            className="px-5 py-2 rounded-full bg-gray-100 dark:bg-gray-800
                       text-gray-800 dark:text-gray-200 font-medium
                       transition-transform duration-300 hover:scale-110"
          >
            Sign In
          </NavLink>

          {/* Sign Up */}
          <NavLink
            to="/signup"
            className="px-5 py-2 rounded-full bg-black text-white font-medium
                       transition-transform duration-300 hover:scale-110"
          >
            Sign Up
          </NavLink>
        </div>
      </div>
    </header>
  );
}
