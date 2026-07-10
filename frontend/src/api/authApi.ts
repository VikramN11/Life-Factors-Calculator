import { apiRequest } from './client'
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  RegisterResponse,
  User,
} from '../types/auth'

export async function loginRequest(
  credentials: LoginCredentials,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: credentials,
    skipAuth: true,
  })
}

export async function registerRequest(
  credentials: RegisterCredentials,
): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>('/auth/register', {
    method: 'POST',
    body: credentials,
    skipAuth: true,
  })
}

export async function refreshTokenRequest(): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/refresh', {
    method: 'POST',
    skipAuth: true,
  })
}

export async function getCurrentUserRequest(token: string): Promise<User> {
  return apiRequest<User>('/auth/me', { token })
}

export async function logoutRequest(token?: string | null): Promise<void> {
  await apiRequest<{ message: string }>('/auth/logout', {
    method: 'POST',
    token,
  })
}
