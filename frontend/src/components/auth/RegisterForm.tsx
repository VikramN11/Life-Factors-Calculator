import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from '../../utils/validateAuth'

export function RegisterForm() {
  const navigate = useNavigate()
  const { register, isSubmitting, error, clearError } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearError()

    const errors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    }

    setFieldErrors(errors)
    if (Object.values(errors).some(Boolean)) return

    const trimmedEmail = email.trim()

    try {
      await register({
        name: name.trim(),
        email: trimmedEmail,
        password,
      })

      navigate('/login', {
        replace: true,
        state: { email: trimmedEmail, registered: true },
      })
    } catch {
      // Error is handled in AuthContext.
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="register-name">Full name</label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
          placeholder="Your name"
        />
        {fieldErrors.name && (
          <p className="error-message" role="alert">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="register-email">Email</label>
        <input
          id="register-email"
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
        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(fieldErrors.password)}
          placeholder="At least 6 characters"
        />
        {fieldErrors.password && (
          <p className="error-message" role="alert">
            {fieldErrors.password}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="register-confirm-password">Confirm password</label>
        <input
          id="register-confirm-password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          aria-invalid={Boolean(fieldErrors.confirmPassword)}
          placeholder="Repeat your password"
        />
        {fieldErrors.confirmPassword && (
          <p className="error-message" role="alert">
            {fieldErrors.confirmPassword}
          </p>
        )}
      </div>

      {error && (
        <p className="error-message form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="auth-button" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </form>
  )
}
