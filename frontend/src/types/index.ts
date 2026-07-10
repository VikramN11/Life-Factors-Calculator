import type { FactorId } from '../data/factors'

export type FactorResult = {
  id: FactorId
  name: string
  min: number
  max: number
  mother: number
  father: number
  total: number
}

export type CalculationResult = {
  factors: FactorResult[]
  motherTotal: number
  fatherTotal: number
  grandTotal: number
  dominantParent: 'Mother' | 'Father'
  dayOfMonth: number
}

export type DateValidation = {
  valid: boolean
  message: string
}
