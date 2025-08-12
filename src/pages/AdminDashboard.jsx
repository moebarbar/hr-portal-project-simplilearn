import { useState } from 'react'

export default function AdminDashboard() {
  const employees = [
    { id: 1, name: "Alice Johnson", position: "Software Engineer", email: "alice.johnson@example.com" },
    { id: 2, name: "Bob Smith", position: "Product Manager", email: "bob.smith@example.com" },
    { id: 3, name: "Carol Williams", position: "UX Designer", email: "carol.williams@example.com" },
  ]

  const initialLeaveRequests = [
    {
      id: 1,
      employeeName: "Alice Johnson",
      startDate: "2025-08-15",
      endDate: "2025-08-20",
      reason: "Vacation",
      status: "Pending"
    },
    {
      id: 2,
      employeeName: "Bob Smith",
      startDate: "2025-08-22",
      endDate: "2025-08-25",
      reason: "Medical",
      status: "Pending"
    },
  ]

  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests)

  const handleApprove = (id) => {
    setLeaveRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: "Approved" } : req))
    )
  }

  const handleReject = (id) => {
    setLeaveRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: "Rejected" } : req))
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-green-300 to-blue-200 dark:from-gray-900 dark:via-green-900 dark:to-gray-800 transition-colors duration-500 py-10">
      <div className="relative max-w-6xl w-full p-8 md:p-12 bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 backdrop-blur-lg">
        <div className="flex flex-col items-center mb-8">
          <svg className="w-14 h-14 text-green-700 dark:text-green-300 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3" /></svg>
          <h2 className="text-4xl font-extrabold text-center text-green-700 dark:text-green-300 tracking-tight">Admin Dashboard</h2>
        </div>
        <p className="mb-10 text-lg text-gray-500 dark:text-gray-300 text-center">Welcome, HR Admin! Here you can manage employees and leave requests.</p>

        <section className="mb-14">
          <h3 className="text-2xl font-bold mb-5 text-blue-700 dark:text-blue-300 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-500 dark:text-blue-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4V6a4 4 0 10-8 0v4m12 4v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2a2 2 0 012-2h12a2 2 0 012 2z" /></svg>
            Employees
          </h3>
          <div className="overflow-x-auto rounded-lg shadow">
            <table className="min-w-full bg-white/90 dark:bg-gray-900/90">
              <thead>
                <tr className="bg-blue-50/80 dark:bg-gray-800/80">
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Email</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id} className="hover:bg-blue-100/70 dark:hover:bg-gray-700/70 transition">
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{emp.name}</td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{emp.position}</td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{emp.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-bold mb-5 text-green-700 dark:text-green-300 flex items-center gap-2">
            <svg className="w-6 h-6 text-green-500 dark:text-green-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m-4-5v9" /></svg>
            Leave Requests
          </h3>
          <div className="overflow-x-auto rounded-lg shadow">
            <table className="min-w-full bg-white/90 dark:bg-gray-900/90">
              <thead>
                <tr className="bg-green-50/80 dark:bg-gray-800/80">
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Start Date</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">End Date</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Reason</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-green-100/70 dark:hover:bg-gray-700/70 transition">
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{req.employeeName}</td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{req.startDate}</td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{req.endDate}</td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">{req.reason}</td>
                    <td className={`px-6 py-4 border-b border-gray-200 dark:border-gray-800 font-semibold ${
                      req.status === "Approved"
                      ? "text-green-600 dark:text-green-400"
                      : req.status === "Rejected"
                      ? "text-red-600 dark:text-red-400"
                      : "text-yellow-600 dark:text-yellow-400"
                  }`}>
                      {req.status}
                    </td>
                    <td className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 space-x-2">
                      {req.status === "Pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(req.id)}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-1 px-4 rounded transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(req.id)}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-4 rounded transition"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

