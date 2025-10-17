import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  FaSearch,
  FaUserPlus,
  FaSignInAlt,
  FaInfoCircle,
  FaToolbox,
  FaListUl,
} from "react-icons/fa";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: "/about", label: "Policy", icon: <FaInfoCircle className="inline-block mr-1" /> },
    { path: "/single-tools", label: "Single Tools", icon: <FaToolbox className="inline-block mr-1" /> },
    { path: "/tools-limit", label: "Tools Limit", icon: <FaListUl className="inline-block mr-1" /> },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="Go to homepage">
          <img src={logo} alt="NoxsTools Logo" className="h-10 w-auto object-contain" loading="lazy" />
          <span className="text-2xl font-bold text-blue-700 tracking-tight">
            Noxs<span className="text-black">Tools</span>
          </span>
        </Link>

        {/* Center: Nav Links + Search */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-8">
          {/* Nav Links */}
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 text-[15px] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 pb-0.5"
                      : "text-gray-700 hover:text-blue-600"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Minimal Search */}
          <form role="search" aria-label="Site search" className="relative w-[180px]">
            <input
              type="search"
              placeholder="Search..."
              className="pl-8 pr-3 py-1.5 rounded-full text-sm bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-inner transition-all w-full"
            />
            <FaSearch className="absolute left-2.5 top-2 text-gray-400 text-sm" />
          </form>
        </div>

        {/* Right side: Login / Sign Up */}
<div className="hidden lg:flex items-center gap-4">
  {/* Login Button */}
  <button
    onClick={() => (window.location.href = "https://app.noxstools.com/login")}
    className="flex items-center gap-2 border-2 border-blue-600 text-blue-600 font-medium px-4 py-2.5 rounded-xl 
      hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg text-sm transform hover:-translate-y-0.5"
  >
    <FaSignInAlt className="text-base" />
    Login
  </button>

  {/* Sign Up Button */}
  <button
    onClick={() => (window.location.href = "https://app.noxstools.com/signup/cart")}
    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold px-4 py-3 rounded-xl
      shadow-lg hover:shadow-xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 text-sm transform hover:-translate-y-0.5"
  >
    <FaUserPlus className="text-base" />
    Sign Up
  </button>
</div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md animate-fadeIn">
          <div className="container mx-auto max-w-7xl px-4 py-4 flex flex-col gap-4 items-center">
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

            {/* Minimal Mobile Search */}
            <form role="search" aria-label="Site search" className="relative w-full max-w-xs">
              <input
                type="search"
                placeholder="Search..."
                className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded-full text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
              <FaSearch className="absolute left-2.5 top-2 text-gray-400 text-sm" />
            </form>

            {/* Login & Signup Buttons */}
            <div className="flex flex-col gap-2 w-full max-w-xs mt-2">
              <button
                onClick={() => (window.location.href = "https://app.noxstools.com/login")}
                className="flex items-center justify-center gap-2 border border-blue-600 text-blue-600 font-medium px-4 py-2 rounded-lg 
                hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm text-sm"
              >
                <FaSignInAlt />
                Login
              </button>

              <button
                onClick={() => (window.location.href = "https://app.noxstools.com/signup/cart")}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-4 py-2 rounded-lg
                shadow-md hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-sm"
              >
                <FaUserPlus />
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
