import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 text-white px-4 md:px-8 py-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
        <Link to="/" className="text-2xl font-extrabold tracking-tight hover:text-blue-200 transition">HR Portal</Link>
      </div>
      {/* Desktop menu */}
      <div className="hidden md:flex space-x-2 md:space-x-4 items-center">
        {!user && (
          <>
            <Link to="/" className="hover:text-blue-200 font-semibold transition">Login</Link>
            <Link to="/register" className="hover:text-blue-200 font-semibold transition">Register</Link>
          </>
        )}
        {user && (
          <>
            {user.role === 'admin' && (
              <Link to="/admin" className="hover:text-blue-200 font-semibold transition">Admin Dashboard</Link>
            )}
            {user.role === 'employee' && (
              <Link to="/employee" className="hover:text-blue-200 font-semibold transition">Employee Dashboard</Link>
            )}
            <button
              onClick={logout}
              className="bg-red-600 px-4 py-1.5 rounded-lg hover:bg-red-700 font-bold shadow transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
      {/* Mobile menu button */}
      <button
        className="md:hidden flex items-center px-2 py-1 rounded hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-white"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white flex flex-col items-center py-4 space-y-2 md:hidden shadow-lg z-50 animate-fade-in">
          {!user && (
            <>
              <Link to="/" className="hover:text-blue-200 font-semibold transition" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="hover:text-blue-200 font-semibold transition" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
          {user && (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:text-blue-200 font-semibold transition" onClick={() => setMenuOpen(false)}>Admin Dashboard</Link>
              )}
              {user.role === 'employee' && (
                <Link to="/employee" className="hover:text-blue-200 font-semibold transition" onClick={() => setMenuOpen(false)}>Employee Dashboard</Link>
              )}
              <button
                onClick={() => { logout(); setMenuOpen(false) }}
                className="bg-red-600 px-4 py-1.5 rounded-lg hover:bg-red-700 font-bold shadow transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
