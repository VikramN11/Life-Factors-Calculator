export type User = {
  id: string
  name: string
  email: string
}

export type AuthResponse = {
  accessToken: string
  user: User
}

export type RegisterResponse = {
  message: string
  user: User
}

export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterCredentials = {
  name: string
  email: string
  password: string
}

export type AuthState = {
  user: User | null
  isAuthenticated: boolean
  isInitializing: boolean
  isSubmitting: boolean
  error: string | null
}

export type JwtPayload = {
  sub?: string
  email?: string
  name?: string
  exp?: number
}
