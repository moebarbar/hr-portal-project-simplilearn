import { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // user object or null
  const navigate = useNavigate()

  const login = (email, password) => {
    // Simulate login (replace with real API call later)
    // For demo, admin@example.com is admin, others are employees
    if (!email || !password) return false

    let role = 'employee'
    if (email === 'admin@example.com') role = 'admin'

    setUser({ email, role })
    // Redirect based on role
    if (role === 'admin') navigate('/admin')
    else navigate('/employee')

    return true
  }

  const logout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export function useAuth() {
  return useContext(AuthContext)
}
