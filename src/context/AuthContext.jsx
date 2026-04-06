import { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const signup = useCallback((name, email, password) => {
    setIsLoading(true)
    setError(null)
    try {
      // Mock signup - just create a user object
      const newUser = {
        id: 'user_' + Date.now(),
        name,
        email,
        bio: '',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        location: '',
        joinedDate: new Date().toISOString(),
        stories: [],
        isVerified: false,
      }
      setUser(newUser)
      // Store in localStorage
      localStorage.setItem('travel_user', JSON.stringify(newUser))
      localStorage.setItem('travel_auth_token', 'mock_token_' + newUser.id)
      return { success: true, user: newUser }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = useCallback((email, password) => {
    setIsLoading(true)
    setError(null)
    try {
      // Mock login - retrieve from localStorage or create new
      const storedUser = localStorage.getItem('travel_user')
      if (storedUser && JSON.parse(storedUser).email === email) {
        const userData = JSON.parse(storedUser)
        setUser(userData)
        localStorage.setItem('travel_auth_token', 'mock_token_' + userData.id)
        return { success: true, user: userData }
      } else {
        // For demo, create a new user if doesn't exist
        return signup('Demo User', email, password)
      }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setIsLoading(false)
    }
  }, [signup])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('travel_user')
    localStorage.removeItem('travel_auth_token')
  }, [])

  const updateProfile = useCallback((updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('travel_user', JSON.stringify(updatedUser))
    return updatedUser
  }, [user])

  // Check for existing session on app load
  const checkAuth = useCallback(() => {
    const storedUser = localStorage.getItem('travel_user')
    const token = localStorage.getItem('travel_auth_token')
    if (storedUser && token) {
      setUser(JSON.parse(storedUser))
      return true
    }
    return false
  }, [])

  const value = {
    user,
    isLoading,
    error,
    login,
    signup,
    logout,
    updateProfile,
    checkAuth,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
