import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import type { LoginLocationState } from '../../types/router'
import { validateEmail, validatePassword } from '../../utils/validateAuth'

export function LoginForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const locationState = location.state as LoginLocationState | null
  const { login, isSubmitting, error, clearError } = useAuth()

  const [email, setEmail] = useState(locationState?.email ?? '')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({
    email: '',
    password: '',
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearError()

    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)

    setFieldErrors({ email: emailError, password: passwordError })
    if (emailError || passwordError) return

    try {
      await login({ email: email.trim(), password })
      const redirectTo = locationState?.from?.pathname ?? '/'
      navigate(redirectTo, { replace: true })
    } catch {
      // Error is handled in AuthContext.
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {locationState?.registered && (
        <p className="success-message" role="status">
          Account created successfully. Sign in to continue.
        </p>
      )}

      <div className="form-field">
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          placeholder="you@example.com"
        />
        {fieldErrors.email && (
          <p className="error-message" role="alert">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(fieldErrors.password)}
          placeholder="Enter your password"
        />
        {fieldErrors.password && (
          <p className="error-message" role="alert">
            {fieldErrors.password}
          </p>
        )}
      </div>

      {error && (
        <p className="error-message form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="auth-button" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <p className="auth-switch">
        Don&apos;t have an account? <Link to="/register">Create one</Link>
      </p>
    </form>
  )
}
