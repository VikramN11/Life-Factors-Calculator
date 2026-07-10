import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import { config } from '../config/env.js'
import {
  deleteRefreshToken,
  saveRefreshToken,
} from '../store/userStore.js'

export function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
    },
    config.jwtAccessSecret,
    { expiresIn: config.accessTokenExpiresIn },
  )
}

export function signRefreshToken(user) {
  const tokenId = uuidv4()

  const token = jwt.sign(
    {
      sub: user.id,
      jti: tokenId,
    },
    config.jwtRefreshSecret,
    { expiresIn: config.refreshTokenExpiresIn },
  )

  saveRefreshToken(tokenId, user.id)

  return { token, tokenId }
}

export function verifyAccessToken(token) {
  return jwt.verify(token, config.jwtAccessSecret)
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, config.jwtRefreshSecret)
}

export function revokeRefreshToken(tokenId) {
  deleteRefreshToken(tokenId)
}
