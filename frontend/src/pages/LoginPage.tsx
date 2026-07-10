import { LoginForm } from '../components/auth/LoginForm'
import { ThemeToggle } from '../components/ThemeToggle'

export function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-page-top">
        <ThemeToggle />
      </div>

      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in</h1>
        <p className="subtitle">
          Access your Parental Legacy &amp; Life Factors Calculator.
        </p>
        <LoginForm />
      </div>
    </div>
  )
}
