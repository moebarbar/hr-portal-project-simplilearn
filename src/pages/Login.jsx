import { useState } from 'react'
import TextInput from '../components/TextInput.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = login(email, password)
    if (!success) {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-400 to-blue-200 dark:from-gray-900 dark:via-blue-900 dark:to-gray-800 transition-colors duration-500">
      <div className="flex w-full max-w-4xl bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 backdrop-blur-lg overflow-hidden">
        {/* Left side: Login/Register options */}
        <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-gradient-to-b from-blue-700 to-blue-500 dark:from-blue-900 dark:to-blue-700 p-8 gap-8">
          <svg className="w-10 h-10 text-white mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mb-4">Welcome to HR Portal</h2>
          <div className="flex flex-col gap-4 w-full max-w-xs">
            <Link to="/" className="w-full text-center py-2 rounded-lg bg-white/90 text-blue-700 font-bold shadow hover:bg-blue-100 transition">Login</Link>
            <Link to="/register" className="w-full text-center py-2 rounded-lg bg-white/90 text-blue-700 font-bold shadow hover:bg-blue-100 transition">Register</Link>
          </div>
        </div>
        {/* Right side: Login form */}
        <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12">
          <div className="flex flex-col items-center mb-6">
            <svg className="w-8 h-8 text-blue-700 dark:text-blue-300 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
            <h2 className="text-2xl font-extrabold text-center text-blue-700 dark:text-blue-300 tracking-tight">Login</h2>
          </div>
          {error && <p className="text-red-600 mb-4 text-center font-semibold animate-shake">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-xs">
            <TextInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
            <TextInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wide mt-2"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
