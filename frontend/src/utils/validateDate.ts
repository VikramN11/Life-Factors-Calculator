import type { DateValidation } from '../types'

export function validateDateOfBirth(value: string): DateValidation {
  if (!value) {
    return { valid: false, message: 'Please select your date of birth.' }
  }

  const date = new Date(value + 'T00:00:00')

  if (Number.isNaN(date.getTime())) {
    return { valid: false, message: 'Please enter a valid date.' }
  }

  const [year, month, day] = value.split('-').map(Number)
  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return { valid: false, message: 'Please enter a valid date.' }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (date > today) {
    return { valid: false, message: 'Date of birth cannot be in the future.' }
  }

  const oldest = new Date()
  oldest.setFullYear(oldest.getFullYear() - 150)
  if (date < oldest) {
    return { valid: false, message: 'Please enter a realistic date of birth.' }
  }

  return { valid: true, message: '' }
}
