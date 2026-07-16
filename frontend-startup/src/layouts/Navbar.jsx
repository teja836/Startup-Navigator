import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinkClass = ({ isActive }) =>
    `text-[15px] font-medium transition ${
      isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
    }`;
  const mobileNavLinkClass = ({ isActive }) =>
    `block font-medium transition ${
      isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
    }`;
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-20">
        
          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
              S
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-800">
                Startup Navigator
              </h1>

              <p className="text-xs text-gray-500">
                Build • Learn • Grow
              </p>
            </div>

          </div>

          {/* Desktop Menu */}

          <div className="hidden lg:flex items-center space-x-8">

            <NavLink
              to="/"
              end
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/topics"
              className={navLinkClass}
            >
              Topics
            </NavLink>

            <NavLink
              to="/ai-search"
              className={navLinkClass}
            >
              AI Search
            </NavLink>

            <Link
              to="/resources"
              className="text-[15px] font-medium text-slate-700 hover:text-blue-600 transition"
            >
              Resources
            </Link>

            <Link
              to="/about"
              className="text-[15px] font-medium text-slate-700 hover:text-blue-600 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-[15px] font-medium text-slate-700 hover:text-blue-600 transition"
            >
              Contact
            </Link>

          </div>

          {/* Desktop Buttons */}

          <div className="hidden lg:flex items-center gap-3">

            <Link
              to="/login"
              className="px-5 py-2.5 border border-gray-300 rounded-lg text-slate-700 font-medium hover:border-blue-600 hover:text-blue-600 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Get Started
            </Link>

          </div>

          {/* Mobile Menu Button */}

          <div className="lg:hidden">

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700"
            >
              {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
            </button>

          </div>

        </div>

      </div>

      {/* Mobile Menu */}

      {isOpen && (

        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">

          <div className="px-6 py-5 space-y-4">

            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={mobileNavLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/topics"
              onClick={closeMenu}
              className={mobileNavLinkClass}
            >
              Topics
            </NavLink>

            <NavLink
              to="/ai-search"
              onClick={closeMenu}
              className={mobileNavLinkClass}
            >
              AI Search
            </NavLink>

            <Link
              to="/resources"
              className="block text-slate-700 font-medium hover:text-blue-600"
            >
              Resources
            </Link>

            <Link
              to="/about"
              className="block text-slate-700 font-medium hover:text-blue-600"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="block text-slate-700 font-medium hover:text-blue-600"
            >
              Contact
            </Link>

            <hr />

            <Link
              to="/login"
              className="block text-center border border-gray-300 py-3 rounded-lg font-medium"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="block text-center bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Get Started
            </Link>

          </div>

        </div>

      )}

    </nav>
  );
};

export default Navbar;
