import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function ProtectedRoute({ children }) {
  const { user, isAuthenticated, loading } = useAuth()

  console.log('ProtectedRoute - State:', { user, isAuthenticated, loading })

  if (loading) {
    console.log('ProtectedRoute - Loading...')
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    console.log('ProtectedRoute - Not authenticated, redirecting to login')
    return <Navigate to="/login" replace />
  }

  console.log('ProtectedRoute - Authenticated, rendering children')
  return children
}

export default ProtectedRoute
