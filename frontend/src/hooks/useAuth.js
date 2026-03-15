import { useAuthContext } from '../context/AuthContext'
import { authService } from '../services/api'
import { useState } from 'react'

export function useAuth() {
  const { user, token, loading, login, logout, updateUser } = useAuthContext()
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState(null)

  const handleLogin = async (email, password) => {
    setAuthLoading(true)
    setAuthError(null)
    try {
      const { token: t, user: u } = await authService.login(email, password)
      login(u, t)
      return true
    } catch (err) {
      setAuthError(err.response?.data?.message || err.message || 'Login failed')
      return false
    } finally {
      setAuthLoading(false)
    }
  }

  const handleRegister = async (name, email, password) => {
    setAuthLoading(true)
    setAuthError(null)
    try {
      const { token: t, user: u } = await authService.register(name, email, password)
      login(u, t)
      return true
    } catch (err) {
      setAuthError(err.response?.data?.message || err.message || 'Registration failed')
      return false
    } finally {
      setAuthLoading(false)
    }
  }

  return {
    user,
    token,
    isAuthenticated: !!token,
    loading: loading || authLoading,
    error: authError,
    login: handleLogin,
    register: handleRegister, // ← this was missing
    logout,
    updateUser,
    clearError: () => setAuthError(null),
  }
}