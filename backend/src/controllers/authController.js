import {
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
} from '../services/authService.js'
import {
  clearRefreshTokenCookie,
  getRefreshTokenFromRequest,
  setRefreshTokenCookie,
} from '../utils/cookies.js'

function sendAuthResponse(res, { user, accessToken, refreshToken }) {
  setRefreshTokenCookie(res, refreshToken)

  return res.status(200).json({
    user,
    accessToken,
  })
}

export async function register(req, res, next) {
  try {
    const result = await registerUser(req.body)

    return res.status(201).json({
      message: 'Account created successfully.',
      user: result.user,
    })
  } catch (error) {
    next(error)
  }
}

export async function login(req, res, next) {
  try {
    const result = await loginUser(req.body)
    return sendAuthResponse(res, result)
  } catch (error) {
    next(error)
  }
}

export async function refresh(req, res, next) {
  try {
    const refreshToken = getRefreshTokenFromRequest(req)
    const result = refreshSession(refreshToken)
    return sendAuthResponse(res, result)
  } catch (error) {
    clearRefreshTokenCookie(res)
    next(error)
  }
}

export async function me(req, res) {
  return res.status(200).json(req.user)
}

export async function logout(req, res) {
  const refreshToken = getRefreshTokenFromRequest(req)
  logoutUser(refreshToken)
  clearRefreshTokenCookie(res)

  return res.status(200).json({ message: 'Logged out successfully.' })
}
