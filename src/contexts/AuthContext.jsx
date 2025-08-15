import { createContext, useContext, useEffect, useState } from 'react'
import { pb } from '../lib/pocketbase'

const AuthContext = createContext({})

export const useAuth = () => {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated
    if (pb.authStore.isValid) {
      console.log('User already authenticated:', pb.authStore.model)
      setUser(pb.authStore.model)
    } else {
      console.log('No existing authentication found')
      setUser(null)
    }
    setLoading(false)

    // Listen for auth changes
    const unsubscribe = pb.authStore.onChange((auth) => {
      console.log('Auth state changed:', auth)
      setUser(auth.model)
      setLoading(false)
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const signIn = async (email, password) => {
    try {
      console.log('Attempting to sign in:', email)
      const authData = await pb.collection('users').authWithPassword(email, password)
      console.log('Sign in successful:', authData)
      setUser(authData.record)
      return { success: true, user: authData.record }
    } catch (error) {
      console.error('Sign in error:', error)
      throw new Error(error.message)
    }
  }

  const signUp = async (email, password, passwordConfirm, name) => {
    try {
      console.log('Attempting to sign up:', email)
      const data = {
        email,
        password,
        passwordConfirm,
        name
      }
      
      const record = await pb.collection('users').create(data)
      console.log('Sign up successful:', record)
      
      // Auto-login after signup
      const authData = await pb.collection('users').authWithPassword(email, password)
      console.log('Auto-login after signup:', authData)
      setUser(authData.record)
      return { success: true, user: authData.record }
    } catch (error) {
      console.error('Sign up error:', error)
      throw new Error(error.message)
    }
  }

  const signOut = async () => {
    try {
      console.log('Signing out...')
      console.log('Before signout - Auth state:', {
        isValid: pb.authStore.isValid,
        model: pb.authStore.model,
        token: pb.authStore.token
      })
      
      // Clear PocketBase auth store
      pb.authStore.clear()
      
      // Clear local state
      setUser(null)
      
      console.log('After signout - Auth state:', {
        isValid: pb.authStore.isValid,
        model: pb.authStore.model,
        token: pb.authStore.token
      })
      
      // Force a page reload to clear any cached state
      window.location.reload()
    } catch (error) {
      console.error('Error during signout:', error)
      // Even if there's an error, clear the local state
      setUser(null)
      pb.authStore.clear()
    }
  }

  const value = {
    user,
    signIn,
    signUp,
    signOut,
    loading,
    isAuthenticated: pb.authStore.isValid
  }

  console.log('AuthContext state:', { 
    user, 
    isAuthenticated: pb.authStore.isValid, 
    loading,
    authStoreToken: pb.authStore.token ? 'present' : 'none'
  })

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
