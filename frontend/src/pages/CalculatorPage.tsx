import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ComparisonChart } from '../components/ComparisonChart'
import { DobInput } from '../components/DobInput'
import { ExportButtons } from '../components/ExportButtons'
import { FactorTable } from '../components/FactorTable'
import { ParentalLegacy } from '../components/ParentalLegacy'
import { ThemeToggle } from '../components/ThemeToggle'
import { TotalsSummary } from '../components/TotalsSummary'
import { useAuth } from '../context/AuthContext'
import { calculateLifeFactors } from '../utils/calculateLifeFactors'
import { validateDateOfBirth } from '../utils/validateDate'

export function CalculatorPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [dob, setDob] = useState('')
  const [error, setError] = useState('')
  const chartRef = useRef<HTMLDivElement>(null)

  const result = useMemo(() => {
    const validation = validateDateOfBirth(dob)
    if (!validation.valid) return null

    const date = new Date(dob + 'T00:00:00')
    return calculateLifeFactors(date)
  }, [dob])

  const handleDobChange = (value: string) => {
    setDob(value)
    const validation = validateDateOfBirth(value)
    setError(validation.valid ? '' : validation.message)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Life Factors Calculator</p>
          <h1>Parental Legacy &amp; Life Factors</h1>
          <p className="subtitle">
            Welcome, {user?.name}. Enter your date of birth to reveal how
            maternal and paternal lineages shape your seven life factors.
          </p>
        </div>

        <div className="header-actions">
          <ThemeToggle />
          <button type="button" className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="app-main">
        <section className="input-card">
          <DobInput value={dob} error={error} onChange={handleDobChange} />
          {!dob && (
            <p className="hint">
              Select a valid date of birth. Values calculate automatically.
            </p>
          )}
        </section>

        {result && (
          <>
            <ParentalLegacy result={result} />
            <TotalsSummary result={result} />
            <FactorTable result={result} />
            <ComparisonChart ref={chartRef} result={result} />
            <ExportButtons
              dob={dob}
              result={result}
              userName={user?.name}
              chartRef={chartRef}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Grand total always equals 100 — Mother + Father across all factors.</p>
      </footer>
    </div>
  )
}
