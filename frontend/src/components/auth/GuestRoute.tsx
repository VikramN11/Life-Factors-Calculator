import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import type { ReactNode } from 'react'
import { AuthLoading } from './AuthLoading'

type GuestRouteProps = {
  children: ReactNode
}

export function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated, isInitializing } = useAuth()

  if (isInitializing) {
    return <AuthLoading message="Loading..." />
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}
