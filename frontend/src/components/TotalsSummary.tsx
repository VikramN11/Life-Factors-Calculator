import type { CalculationResult } from '../types'

type TotalsSummaryProps = {
  result: CalculationResult
}

function formatValue(value: number): string {
  return value.toFixed(3)
}

export function TotalsSummary({ result }: TotalsSummaryProps) {
  return (
    <div className="totals-grid">
      <article className="summary-card mother">
        <span className="label">Mother Total</span>
        <strong>{formatValue(result.motherTotal)}</strong>
      </article>
      <article className="summary-card father">
        <span className="label">Father Total</span>
        <strong>{formatValue(result.fatherTotal)}</strong>
      </article>
      <article className="summary-card grand">
        <span className="label">Grand Total</span>
        <strong>{formatValue(result.grandTotal)}</strong>
      </article>
    </div>
  )
}
