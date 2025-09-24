import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/img1.jpg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 w-full z-50 mt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img src={logo} alt="Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              Home
            </Link>
            <Link
              to="/use-cases"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              Use Cases
            </Link>
            <Link
              to="/meet-hires"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              Meet the Hires
            </Link>
            <Link
              to="/how-it-works"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              How It Works
            </Link>
            <Link
              to="/integrations"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              Integrations
            </Link>
            <Link
              to="/results"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
            >
              Results
            </Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/book-demo"
              className="bg-blue-800 text-white px-5 py-2 rounded-md font-semibold shadow hover:bg-blue-600 transition"
            >
              Book a Demo
            </Link>
            <Link
              to="/live-demo"
              className="border border-blue-700 text-blue-700 px-5 py-2 rounded-md font-semibold hover:bg-blue-50 transition"
            >
              Try Live Demo
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-700 focus:outline-none"
            >
              <svg
                className="h-7 w-7"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="flex flex-col items-center space-y-2 py-4">
            <Link
              to="/"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/use-cases"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              Use Cases
            </Link>
            <Link
              to="/meet-hires"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              Meet the Hires
            </Link>
            <Link
              to="/how-it-works"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              How It Works
            </Link>
            <Link
              to="/integrations"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              Integrations
            </Link>
            <Link
              to="/results"
              className="text-gray-700 font-medium hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              Results
            </Link>
            <Link
              to="/book-demo"
              className="w-11/12 text-center bg-blue-700 text-white px-5 py-2 rounded-md font-semibold shadow hover:bg-blue-800 transition"
              onClick={() => setOpen(false)}
            >
              Book a Demo
            </Link>
            <Link
              to="/live-demo"
              className="w-11/12 text-center border border-blue-700 text-blue-700 px-5 py-2 rounded-md font-semibold hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              Try Live Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
