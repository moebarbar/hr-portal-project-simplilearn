import { useAuth } from '../context/AuthContext.jsx'
import { Navigate } from 'react-router-dom'

export default function RequireAuth({ children, allowedRoles }) {
  const { user } = useAuth()

  if (!user) {
    // Not logged in
    return <Navigate to="/" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but role not allowed
    return <Navigate to="/" replace />
  }

  return children
}
