import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import {
  getCurrentUserRequest,
  loginRequest,
  logoutRequest,
  refreshTokenRequest,
  registerRequest,
} from '../api/authApi'
import { ApiError } from '../api/client'
import type {
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '../types/auth'
import {
  clearAccessToken,
  getAccessToken,
  isTokenExpired,
  setAccessToken,
} from '../utils/tokenStorage'

/* eslint-disable react-refresh/only-export-components */

type AuthAction =
  | { type: 'INIT_START' }
  | { type: 'INIT_SUCCESS'; user: User }
  | { type: 'INIT_FAILURE' }
  | { type: 'SUBMIT_START' }
  | { type: 'AUTH_SUCCESS'; user: User }
  | { type: 'REGISTER_SUCCESS' }
  | { type: 'AUTH_FAILURE'; error: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' }

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  isSubmitting: false,
  error: null,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'INIT_START':
      return { ...state, isInitializing: true, error: null }
    case 'INIT_SUCCESS':
      return {
        ...state,
        user: action.user,
        isAuthenticated: true,
        isInitializing: false,
        error: null,
      }
    case 'INIT_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isInitializing: false,
      }
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, error: null }
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.user,
        isAuthenticated: true,
        isSubmitting: false,
        isInitializing: false,
        error: null,
      }
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        isSubmitting: false,
        error: null,
      }
    case 'AUTH_FAILURE':
      return {
        ...state,
        isSubmitting: false,
        isInitializing: false,
        error: action.error,
      }
    case 'LOGOUT':
      return {
        ...initialState,
        isInitializing: false,
      }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

type AuthContextValue = AuthState & {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

async function restoreSession(): Promise<User | null> {
  const accessToken = getAccessToken()

  if (accessToken && !isTokenExpired(accessToken)) {
    return getCurrentUserRequest(accessToken)
  }

  const refreshed = await refreshTokenRequest()
  setAccessToken(refreshed.accessToken)
  return refreshed.user
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error) return error.message
  return fallback
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    let active = true

    async function initialize() {
      dispatch({ type: 'INIT_START' })

      const hasAccessToken = Boolean(getAccessToken())

      if (!hasAccessToken) {
        try {
          const refreshed = await refreshTokenRequest()
          if (!active) return
          setAccessToken(refreshed.accessToken)
          dispatch({ type: 'INIT_SUCCESS', user: refreshed.user })
          return
        } catch {
          if (!active) return
          clearAccessToken()
          dispatch({ type: 'INIT_FAILURE' })
          return
        }
      }

      try {
        const user = await restoreSession()
        if (!active) return

        if (user) {
          dispatch({ type: 'INIT_SUCCESS', user })
        } else {
          clearAccessToken()
          dispatch({ type: 'INIT_FAILURE' })
        }
      } catch {
        if (!active) return
        clearAccessToken()
        dispatch({ type: 'INIT_FAILURE' })
      }
    }

    initialize()

    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    dispatch({ type: 'SUBMIT_START' })

    try {
      const response = await loginRequest(credentials)
      setAccessToken(response.accessToken)
      dispatch({ type: 'AUTH_SUCCESS', user: response.user })
    } catch (error) {
      const message =
        error instanceof ApiError && error.status === 401
          ? 'Invalid email or password. If you have not registered yet, create an account first.'
          : getErrorMessage(error, 'Login failed. Please try again.')

      dispatch({
        type: 'AUTH_FAILURE',
        error: message,
      })
      throw error
    }
  }, [])

  const register = useCallback(async (credentials: RegisterCredentials) => {
    dispatch({ type: 'SUBMIT_START' })

    try {
      await registerRequest(credentials)
      dispatch({ type: 'REGISTER_SUCCESS' })
    } catch (error) {
      dispatch({
        type: 'AUTH_FAILURE',
        error: getErrorMessage(error, 'Registration failed. Please try again.'),
      })
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    const token = getAccessToken()

    try {
      await logoutRequest(token)
    } catch {
      // Clear local session even if backend logout fails.
    } finally {
      clearAccessToken()
      dispatch({ type: 'LOGOUT' })
    }
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      login,
      register,
      logout,
      clearError,
    }),
    [state, login, register, logout, clearError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
