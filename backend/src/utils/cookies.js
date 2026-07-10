import { config } from '../config/env.js'

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

export function setRefreshTokenCookie(res, refreshToken) {
  res.cookie(config.refreshCookieName, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: SEVEN_DAYS_MS,
    path: '/api/auth',
  })
}

export function clearRefreshTokenCookie(res) {
  res.clearCookie(config.refreshCookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/api/auth',
  })
}

export function getRefreshTokenFromRequest(req) {
  return req.cookies?.[config.refreshCookieName] ?? null
}
