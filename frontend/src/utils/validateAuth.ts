export function validateEmail(email: string): string {
  if (!email.trim()) return 'Email is required.'
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!pattern.test(email)) return 'Enter a valid email address.'
  return ''
}

export function validatePassword(password: string): string {
  if (!password) return 'Password is required.'
  if (password.length < 6) return 'Password must be at least 6 characters.'
  return ''
}

export function validateName(name: string): string {
  if (!name.trim()) return 'Name is required.'
  if (name.trim().length < 2) return 'Name must be at least 2 characters.'
  return ''
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string {
  if (!confirmPassword) return 'Please confirm your password.'
  if (password !== confirmPassword) return 'Passwords do not match.'
  return ''
}
