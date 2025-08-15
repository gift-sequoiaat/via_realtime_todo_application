import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.css'
import AuthDebug from './components/AuthDebug'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Signup from './components/Signup'
import TodoList from './components/TodoList'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <div className="container mx-auto px-4 py-8">
                      <header className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">Todo App</h1>
                        <p className="text-gray-600 dark:text-gray-300">Manage your tasks with ease</p>
                      </header>
                      <TodoList />
                    </div>
                  </ProtectedRoute>
                }
              />
            </Routes>
            <AuthDebug />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
