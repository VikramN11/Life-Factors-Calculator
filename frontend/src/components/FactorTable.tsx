import type { CalculationResult } from '../types'

type FactorTableProps = {
  result: CalculationResult
}

function formatValue(value: number): string {
  return value.toFixed(3)
}

export function FactorTable({ result }: FactorTableProps) {
  return (
    <div className="table-wrapper">
      <table className="factor-table">
        <thead>
          <tr>
            <th>Factor</th>
            <th>Mother</th>
            <th>Father</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {result.factors.map((factor) => (
            <tr key={factor.id}>
              <td data-label="Factor">{factor.name}</td>
              <td data-label="Mother">{formatValue(factor.mother)}</td>
              <td data-label="Father">{formatValue(factor.father)}</td>
              <td data-label="Total">{formatValue(factor.total)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td data-label="Factor">Totals</td>
            <td data-label="Mother">{formatValue(result.motherTotal)}</td>
            <td data-label="Father">{formatValue(result.fatherTotal)}</td>
            <td data-label="Total">{formatValue(result.grandTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
