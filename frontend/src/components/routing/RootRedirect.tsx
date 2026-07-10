import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { AuthLoading } from '../auth/AuthLoading'

export function RootRedirect() {
  const { isAuthenticated, isInitializing } = useAuth()

  if (isInitializing) {
    return <AuthLoading message="Loading application..." />
  }

  return <Navigate to={isAuthenticated ? '/' : '/login'} replace />
}
