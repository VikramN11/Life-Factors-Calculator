import { verifyAccessToken } from '../services/tokenService.js'
import { getUserFromAccessPayload } from '../services/authService.js'

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access token is required.' })
  }

  const token = authHeader.slice(7)

  try {
    const payload = verifyAccessToken(token)
    req.user = getUserFromAccessPayload(payload)
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired access token.' })
  }
}
