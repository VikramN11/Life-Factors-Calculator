type DobInputProps = {
  value: string
  error: string
  onChange: (value: string) => void
}

export function DobInput({ value, error, onChange }: DobInputProps) {
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="dob-input">
      <label htmlFor="dob">Date of Birth</label>
      <input
        id="dob"
        type="date"
        value={value}
        max={today}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'dob-error' : undefined}
      />
      {error && (
        <p id="dob-error" className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
