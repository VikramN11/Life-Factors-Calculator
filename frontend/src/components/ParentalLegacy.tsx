import type { CalculationResult } from '../types'

type ParentalLegacyProps = {
  result: CalculationResult
}

export function ParentalLegacy({ result }: ParentalLegacyProps) {
  const isMother = result.dominantParent === 'Mother'

  return (
    <section className="legacy-card">
      <h2>Parental Legacy</h2>
      <p className="legacy-day">
        Day of birth: <strong>{result.dayOfMonth}</strong>
        {' — '}
        {isMother ? 'odd' : 'even'} day
      </p>
      <p className="legacy-result">
        <span className={isMother ? 'mother-text' : 'father-text'}>
          {result.dominantParent}
        </span>{' '}
        carries the stronger influence across life factors.
      </p>
      <p className="legacy-note">
        {isMother
          ? 'Odd days assign higher values to the Mother lineage.'
          : 'Even days assign higher values to the Father lineage.'}
      </p>
    </section>
  )
}
