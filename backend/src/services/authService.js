import bcrypt from 'bcryptjs'
import {
  createUser,
  findUserByEmail,
  findUserById,
  getRefreshTokenRecord,
  toPublicUser,
} from '../store/userStore.js'
import {
  revokeRefreshToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from './tokenService.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateRegisterInput({ name, email, password }) {
  if (!name?.trim() || name.trim().length < 2) {
    const error = new Error('Name must be at least 2 characters.')
    error.statusCode = 400
    throw error
  }

  if (!email?.trim() || !EMAIL_PATTERN.test(email)) {
    const error = new Error('A valid email is required.')
    error.statusCode = 400
    throw error
  }

  if (!password || password.length < 6) {
    const error = new Error('Password must be at least 6 characters.')
    error.statusCode = 400
    throw error
  }
}

function validateLoginInput({ email, password }) {
  if (!email?.trim() || !password) {
    const error = new Error('Email and password are required.')
    error.statusCode = 400
    throw error
  }
}

export async function registerUser({ name, email, password }) {
  validateRegisterInput({ name, email, password })

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await createUser({ name, email, passwordHash })

  return {
    user: toPublicUser(user),
  }
}

export async function loginUser({ email, password }) {
  validateLoginInput({ email, password })

  const user = findUserByEmail(email)
  if (!user) {
    const error = new Error('Invalid email or password.')
    error.statusCode = 401
    throw error
  }

  const isValidPassword = await bcrypt.compare(password, user.passwordHash)
  if (!isValidPassword) {
    const error = new Error('Invalid email or password.')
    error.statusCode = 401
    throw error
  }

  const accessToken = signAccessToken(user)
  const { token: refreshToken } = signRefreshToken(user)

  return {
    user: toPublicUser(user),
    accessToken,
    refreshToken,
  }
}

export function refreshSession(refreshToken) {
  if (!refreshToken) {
    const error = new Error('Refresh token is missing.')
    error.statusCode = 401
    throw error
  }

  let payload

  try {
    payload = verifyRefreshToken(refreshToken)
  } catch {
    const error = new Error('Invalid or expired refresh token.')
    error.statusCode = 401
    throw error
  }

  const tokenRecord = getRefreshTokenRecord(payload.jti)
  if (!tokenRecord || tokenRecord.userId !== payload.sub) {
    const error = new Error('Refresh token is no longer valid.')
    error.statusCode = 401
    throw error
  }

  const user = findUserById(payload.sub)
  if (!user) {
    const error = new Error('User not found.')
    error.statusCode = 401
    throw error
  }

  revokeRefreshToken(payload.jti)

  const accessToken = signAccessToken(user)
  const { token: newRefreshToken } = signRefreshToken(user)

  return {
    user: toPublicUser(user),
    accessToken,
    refreshToken: newRefreshToken,
  }
}

export function logoutUser(refreshToken) {
  if (!refreshToken) return

  try {
    const payload = verifyRefreshToken(refreshToken)
    revokeRefreshToken(payload.jti)
  } catch {
    // Ignore invalid tokens on logout.
  }
}

export function getUserFromAccessPayload(payload) {
  const user = findUserById(payload.sub)
  if (!user) {
    const error = new Error('User not found.')
    error.statusCode = 401
    throw error
  }

  return toPublicUser(user)
}
