import { useState } from "react"
import TextInput from "../components/TextInput.jsx"
import { Link } from 'react-router-dom'

export default function Register() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Register submitted:", { fullName, email, password })
    // TODO: Add real register logic here later
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-green-300 to-blue-200 dark:from-gray-900 dark:via-green-900 dark:to-gray-800 transition-colors duration-500">
      <div className="flex w-full max-w-4xl bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 backdrop-blur-lg overflow-hidden">
        {/* Left side: Login/Register options */}
        <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-gradient-to-b from-green-600 to-green-400 dark:from-green-900 dark:to-green-700 p-8 gap-8">
          <svg className="w-10 h-10 text-white mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mb-4">Join HR Portal</h2>
          <div className="flex flex-col gap-4 w-full max-w-xs">
            <Link to="/" className="w-full text-center py-2 rounded-lg bg-white/90 text-green-700 font-bold shadow hover:bg-green-100 transition">Login</Link>
            <Link to="/register" className="w-full text-center py-2 rounded-lg bg-white/90 text-green-700 font-bold shadow hover:bg-green-100 transition">Register</Link>
          </div>
        </div>
        {/* Right side: Register form */}
        <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12">
          <div className="flex flex-col items-center mb-4">
            <svg className="w-8 h-8 text-green-700 dark:text-green-300 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
            <h2 className="text-2xl font-extrabold text-center text-green-700 dark:text-green-300 tracking-tight">Register</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-xs">
            <TextInput
              label="Full Name"
              type="text"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
            <TextInput
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
            <TextInput
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Create a password"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wide mt-2"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

