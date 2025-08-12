import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function EmployeeDashboard() {
  const { user } = useAuth()

  // Mock profile data (in real app, fetch from API)
  const profile = {
    fullName: 'John Doe',
    email: user?.email || 'johndoe@example.com',
    position: 'Software Developer',
    department: 'Engineering',
  }

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!startDate || !endDate || !reason) {
      setMessage('Please fill out all fields.')
      return
    }
    // For now just log and clear form
    console.log('Leave request submitted:', { startDate, endDate, reason })
    setMessage('Leave request submitted successfully!')
    setStartDate('')
    setEndDate('')
    setReason('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-400 to-blue-200 dark:from-gray-900 dark:via-blue-900 dark:to-gray-800 transition-colors duration-500 py-10">
      <div className="relative max-w-lg w-full p-0 flex flex-col items-center">
        {/* Colorful border wrapper */}
        <div className="w-full rounded-xl bg-gradient-to-r from-blue-500 via-green-400 to-purple-500 p-1 shadow-2xl">
          <div className="bg-white dark:bg-gray-900 rounded-lg p-6 md:p-8 flex flex-col items-center">
            <div className="flex flex-col items-center mb-6">
              <svg className="w-8 h-8 text-blue-700 dark:text-blue-300 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
              <h2 className="text-2xl font-extrabold text-center text-blue-700 dark:text-blue-300 tracking-tight">Employee Dashboard</h2>
            </div>

            <section className="mb-8 w-full">
              <h3 className="text-lg font-bold mb-3 text-gray-700 dark:text-gray-200 flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500 dark:text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Profile Information
              </h3>
              <div className="bg-blue-50/70 dark:bg-gray-800/70 rounded-lg p-3 mb-3 text-sm">
                <p className="mb-1"><span className="font-semibold text-gray-700 dark:text-gray-200">Full Name:</span> <span className="text-gray-900 dark:text-gray-100">{profile.fullName}</span></p>
                <p className="mb-1"><span className="font-semibold text-gray-700 dark:text-gray-200">Email:</span> <span className="text-gray-900 dark:text-gray-100">{profile.email}</span></p>
                <p className="mb-1"><span className="font-semibold text-gray-700 dark:text-gray-200">Position:</span> <span className="text-gray-900 dark:text-gray-100">{profile.position}</span></p>
                <p><span className="font-semibold text-gray-700 dark:text-gray-200">Department:</span> <span className="text-gray-900 dark:text-gray-100">{profile.department}</span></p>
              </div>
            </section>

            <section className="w-full">
              <h3 className="text-lg font-bold mb-3 text-green-700 dark:text-green-300 flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500 dark:text-green-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m-4-5v9" /></svg>
                Submit Leave Request
              </h3>
              {message && (
                <p
                  className={`mb-3 text-center font-semibold ${
                    message.includes('successfully') ? 'text-green-600' : 'text-red-600'
                  } animate-shake`}
                >
                  {message}
                </p>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">Reason</label>
                  <textarea
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    placeholder="Reason for leave"
                    rows={3}
                    className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-2 rounded-lg shadow transition"
                >
                  Submit Leave Request
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
