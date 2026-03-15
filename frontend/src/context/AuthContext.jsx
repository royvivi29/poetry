import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('mg_user')
      if (!stored) return null
      const parsed = JSON.parse(stored)
      // Normalize — ensure _id always exists
      if (parsed && parsed.id && !parsed._id) {
        parsed._id = parsed.id
      }
      return parsed
    } catch {
      return null
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem('mg_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      authService.getMe()
        .then((freshUser) => {
          // Normalize _id
          if (freshUser && freshUser.id && !freshUser._id) {
            freshUser._id = freshUser.id
          }
          setUser(freshUser)
          localStorage.setItem('mg_user', JSON.stringify(freshUser))
        })
        .catch(() => {
          localStorage.removeItem('mg_token')
          localStorage.removeItem('mg_user')
          setToken(null)
          setUser(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [token])

  const login = (userData, authToken) => {
    // Normalize _id on login
    if (userData && userData.id && !userData._id) {
      userData._id = userData.id
    }
    setUser(userData)
    setToken(authToken)
    localStorage.setItem('mg_token', authToken)
    localStorage.setItem('mg_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('mg_token')
    localStorage.removeItem('mg_user')
  }

  const updateUser = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('mg_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider')
  return ctx
}

export default AuthContext