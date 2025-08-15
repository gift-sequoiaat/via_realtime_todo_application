import { useAuth } from '../contexts/AuthContext'
import { pb } from '../lib/pocketbase'

function AuthDebug() {
  const { user, isAuthenticated, loading } = useAuth()

  const clearAllAuth = () => {
    console.log('Clearing all authentication...')
    pb.authStore.clear()
    localStorage.clear()
    sessionStorage.clear()
    window.location.reload()
  }

  const checkAuthState = () => {
    console.log('=== AUTH DEBUG INFO ===')
    console.log('AuthContext state:', { user, isAuthenticated, loading })
    console.log('PocketBase authStore:', {
      isValid: pb.authStore.isValid,
      model: pb.authStore.model,
      token: pb.authStore.token ? 'present' : 'none'
    })
    console.log('localStorage:', Object.keys(localStorage))
    console.log('sessionStorage:', Object.keys(sessionStorage))
    console.log('=======================')
  }

  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 dark:bg-gray-900 text-white p-4 rounded-lg text-sm max-w-xs border border-gray-700 dark:border-gray-600 shadow-xl">
      <h3 className="font-bold mb-2 text-gray-100 dark:text-white">Auth Debug</h3>
      <div className="space-y-1 text-xs">
        <div className="text-gray-300 dark:text-gray-300">User: {user ? user.email : 'None'}</div>
        <div className="text-gray-300 dark:text-gray-300">Authenticated: {isAuthenticated ? 'Yes' : 'No'}</div>
        <div className="text-gray-300 dark:text-gray-300">Loading: {loading ? 'Yes' : 'No'}</div>
        <div className="text-gray-300 dark:text-gray-300">Token: {pb.authStore.token ? 'Present' : 'None'}</div>
      </div>
      <div className="mt-3 space-y-1">
        <button
          onClick={checkAuthState}
          className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 px-2 py-1 rounded text-xs transition-colors"
        >
          Check State
        </button>
        <button
          onClick={clearAllAuth}
          className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 px-2 py-1 rounded text-xs transition-colors"
        >
          Clear All Auth
        </button>
      </div>
    </div>
  )
}

export default AuthDebug
