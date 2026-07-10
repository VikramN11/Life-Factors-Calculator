import { LIFE_FACTORS } from '../data/factors'
import type { CalculationResult, FactorResult } from '../types'
import { createSeededRandom } from './seededRandom'

const GRAND_TOTAL = 100
const DECIMALS = 3

function round(value: number): number {
  const factor = 10 ** DECIMALS
  return Math.round(value * factor) / factor
}

function sum(values: number[]): number {
  return values.reduce((acc, value) => acc + value, 0)
}

function distributeRemainder(
  factors: FactorResult[],
  field: 'mother' | 'father',
  target: number,
): FactorResult[] {
  const updated = factors.map((factor) => ({ ...factor }))
  let remainder = round(target - sum(updated.map((factor) => factor[field])))

  for (let index = 0; index < updated.length && remainder !== 0; index += 1) {
    const step = remainder > 0 ? 0.001 : -0.001
    updated[index][field] = round(updated[index][field] + step)
    updated[index].total = round(updated[index].mother + updated[index].father)
    remainder = round(remainder - step)
  }

  return updated
}

function balanceGrandTotal(factors: FactorResult[]): FactorResult[] {
  let balanced = factors.map((factor) => ({
    ...factor,
    mother: round(factor.mother),
    father: round(factor.father),
    total: round(factor.mother + factor.father),
  }))

  const motherTarget = round(sum(balanced.map((factor) => factor.mother)))
  const fatherTarget = round(GRAND_TOTAL - motherTarget)

  balanced = distributeRemainder(balanced, 'mother', motherTarget)
  balanced = distributeRemainder(balanced, 'father', fatherTarget)

  balanced = balanced.map((factor) => ({
    ...factor,
    total: round(factor.mother + factor.father),
  }))

  return balanced
}

export function calculateLifeFactors(dob: Date): CalculationResult {
  const dayOfMonth = dob.getDate()
  const motherDominant = dayOfMonth % 2 === 1

  const seed =
    dob.getFullYear() * 10000 + (dob.getMonth() + 1) * 100 + dayOfMonth
  const random = createSeededRandom(seed)

  const weights = LIFE_FACTORS.map(
    (factor) => factor.min + random() * (factor.max - factor.min),
  )
  const weightSum = sum(weights)

  const factors: FactorResult[] = LIFE_FACTORS.map((factor, index) => {
    const factorTotal = (weights[index] / weightSum) * GRAND_TOTAL

    const motherShare = motherDominant
      ? 0.58 + random() * 0.14
      : 0.28 + random() * 0.14

    let mother = factorTotal * motherShare

    mother = Math.max(factor.min, Math.min(factor.max, mother))
    let father = factorTotal - mother

    if (father < factor.min) {
      father = factor.min
      mother = factorTotal - father
    } else if (father > factor.max) {
      father = factor.max
      mother = factorTotal - father
    }

    mother = Math.max(factor.min, Math.min(factor.max, mother))
    father = round(factorTotal - mother)

    return {
      id: factor.id,
      name: factor.name,
      min: factor.min,
      max: factor.max,
      mother: round(mother),
      father: round(father),
      total: round(mother + father),
    }
  })

  const balancedFactors = balanceGrandTotal(factors)
  const motherTotal = round(sum(balancedFactors.map((factor) => factor.mother)))
  const fatherTotal = round(sum(balancedFactors.map((factor) => factor.father)))

  return {
    factors: balancedFactors,
    motherTotal,
    fatherTotal,
    grandTotal: round(motherTotal + fatherTotal),
    dominantParent: motherDominant ? 'Mother' : 'Father',
    dayOfMonth,
  }
}
