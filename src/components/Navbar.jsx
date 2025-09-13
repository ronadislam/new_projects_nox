import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  FaSearch,
  FaUserPlus,
  FaSignInAlt,
  FaBlog,
  FaInfoCircle,
  FaHome,
} from "react-icons/fa";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home", icon: <FaHome className="inline-block mr-1" /> },
    {
      path: "/about",
      label: "About Us",
      icon: <FaInfoCircle className="inline-block mr-1" />,
    },
    {
      path: "/blog",
      label: "Blog",
      icon: <FaBlog className="inline-block mr-1" />,
    },
    {
      path: "/signup",
      label: "Sign Up",
      icon: <FaUserPlus className="inline-block mr-1" />,
    },
    {
      path: "/login",
      label: "Login",
      icon: <FaSignInAlt className="inline-block mr-1" />,
    },
  ];

  return (
    <nav
      className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center h-16">
        {/* Logo + Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 flex-shrink-0"
          aria-label="Go to homepage"
        >
          <img
            src={logo}
            alt="NoxsTools Logo"
            className="h-10 w-auto object-contain"
            loading="lazy"
          />
          <span className="text-2xl font-bold text-blue-900">Noxs<span className="text-2xl font-bold text-black" >Tools</span></span>
        </Link>

        {/* Desktop Menu (only from lg and above) */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-1 transition-colors hover:text-blue-600 ${
                  isActive ? "text-blue-600 font-semibold" : "text-gray-700"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}

          {/* Search bar */}
          <form
            role="search"
            aria-label="Site search"
            className="relative min-w-[180px]"
          >
            <input
              type="search"
              placeholder="Search tools..."
              className="pl-10 pr-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
            />
            <FaSearch className="absolute left-3 top-2.5 text-gray-400" />
          </form>
        </div>

        {/* Mobile/Tablet Menu Button (show on < lg) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile/Tablet Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="container mx-auto max-w-7xl px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 transition-colors hover:text-blue-600 ${
                    isActive ? "text-blue-600 font-semibold" : "text-gray-700"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}

            {/* Mobile/Tablet Search */}
            <form role="search" aria-label="Site search" className="relative">
              <input
                type="search"
                placeholder="Search tools..."
                className="w-full pl-10 pr-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-3 top-2.5 text-gray-400" />
            </form>
          </div>
        </div>
      )}
    </nav>
  );
}
