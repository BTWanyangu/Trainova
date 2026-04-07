import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { api } from '../services/api'

type AuthUser = {
  id: number
  full_name: string
  email: string
}

type AuthContextType = {
  token: string | null
  user: AuthUser | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (fullName: string, email: string, password: string) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('trainova_token'))
  const [user, setUser] = useState<AuthUser | null>(() => {
    const raw = localStorage.getItem('trainova_user')
    return raw ? JSON.parse(raw) : null
  })

  const value = useMemo(
    () => ({
      token,
      user,
      signIn: async (email: string, password: string) => {
        try {
          const response = await api.post('/auth/login', { email, password })
          const nextToken = response.data.access_token
          const nextUser = response.data.user

          localStorage.setItem('trainova_token', nextToken)
          localStorage.setItem('trainova_user', JSON.stringify(nextUser))

          setToken(nextToken)
          setUser(nextUser)
        } catch (error: any) {
          console.error('Login error:', error?.response?.data || error)
          throw new Error(error?.response?.data?.detail || 'Login failed')
        }
      },
      signUp: async (fullName: string, email: string, password: string) => {
        try {
          const response = await api.post('/auth/register', {
            full_name: fullName,
            email,
            password,
          })

          const nextToken = response.data.access_token
          const nextUser = response.data.user

          localStorage.setItem('trainova_token', nextToken)
          localStorage.setItem('trainova_user', JSON.stringify(nextUser))

          setToken(nextToken)
          setUser(nextUser)
        } catch (error: any) {
          console.error('Register error:', error?.response?.data || error)
          throw new Error(error?.response?.data?.detail || 'Registration failed')
        }
      },
      signOut: () => {
        localStorage.removeItem('trainova_token')
        localStorage.removeItem('trainova_user')
        setToken(null)
        setUser(null)
      },
    }),
    [token, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}