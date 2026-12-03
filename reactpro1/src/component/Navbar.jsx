import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/logo.png"
import { useAuth } from '../context-api/AuthContext'
import Logout from './Logout'

function Navbar() {
  const { token } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 shadow-md bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src={logo}
              alt="logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-500 font-medium transition"
            >
              Home
            </Link>

            <Link
              to="/admin"
              className="text-gray-700 font-semibold hover:text-blue-500 transition"
            >
              Admin
            </Link>

            {token ? (
              <Logout />
            ) : (
              <Link
                to="/"
                className="bg-blue-600 text-white rounded-md hover:bg-blue-800 px-3 py-2 font-medium transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col gap-4">

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-blue-500 font-medium"
              >
                Home
              </Link>

              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-blue-500 font-medium"
              >
                Admin
              </Link>

              {token ? (
                <Logout />
              ) : (
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="bg-blue-600 text-white rounded-md hover:bg-blue-800 px-3 py-2 font-medium text-center"
                >
                  Login
                </Link>
              )}

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar