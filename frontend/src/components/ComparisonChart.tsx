import { forwardRef } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import type { CalculationResult } from '../types'

type ComparisonChartProps = {
  result: CalculationResult
}

export const ComparisonChart = forwardRef<HTMLDivElement, ComparisonChartProps>(
  function ComparisonChart({ result }, ref) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const chartData = result.factors.map((factor) => ({
      name: factor.name.split(' ')[0],
      Mother: factor.mother,
      Father: factor.father,
    }))

    const axisColor = isDark ? '#8fada3' : '#5f7a71'
    const gridColor = isDark ? '#2d4a41' : '#c9d8d2'
    const motherColor = isDark ? '#fb923c' : '#c2410c'
    const fatherColor = isDark ? '#60a5fa' : '#1d4ed8'

    return (
      <section className="chart-card">
        <h2>Mother vs Father Comparison</h2>
        <div className="chart-container" ref={ref}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={chartData}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="name"
                tick={{ fill: axisColor, fontSize: 12 }}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fill: axisColor, fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: isDark ? '#13231e' : '#ffffff',
                  border: `1px solid ${gridColor}`,
                  borderRadius: '8px',
                }}
                formatter={(value) =>
                  typeof value === 'number' ? value.toFixed(3) : value
                }
              />
              <Legend />
              <Bar dataKey="Mother" fill={motherColor} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Father" fill={fatherColor} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    )
  },
)
