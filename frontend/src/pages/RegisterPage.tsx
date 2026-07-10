import { RegisterForm } from '../components/auth/RegisterForm'
import { ThemeToggle } from '../components/ThemeToggle'

export function RegisterPage() {
  return (
    <div className="auth-page">
      <div className="auth-page-top">
        <ThemeToggle />
      </div>

      <div className="auth-card">
        <p className="eyebrow">Get started</p>
        <h1>Create account</h1>
        <p className="subtitle">
          Register to save and access your life factor insights.
        </p>
        <RegisterForm />
      </div>
    </div>
  )
}
