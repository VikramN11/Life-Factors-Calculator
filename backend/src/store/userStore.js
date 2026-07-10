import { mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, '../../data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

const usersById = new Map()
const usersByEmail = new Map()
const refreshTokens = new Map()

async function persistUsers() {
  await mkdir(DATA_DIR, { recursive: true })
  const users = Array.from(usersById.values())
  await writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8')
}

export async function loadUsers() {
  try {
    const raw = await readFile(USERS_FILE, 'utf-8')
    const users = JSON.parse(raw)

    if (!Array.isArray(users)) return

    for (const user of users) {
      usersById.set(user.id, user)
      usersByEmail.set(user.email, user)
    }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Failed to load users:', error.message)
    }
  }
}

export function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  }
}

export function findUserByEmail(email) {
  return usersByEmail.get(email.toLowerCase()) ?? null
}

export function findUserById(id) {
  return usersById.get(id) ?? null
}

export async function createUser({ name, email, passwordHash }) {
  const normalizedEmail = email.toLowerCase()

  if (usersByEmail.has(normalizedEmail)) {
    const error = new Error('Email is already registered.')
    error.statusCode = 409
    throw error
  }

  const user = {
    id: uuidv4(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  usersById.set(user.id, user)
  usersByEmail.set(user.email, user)
  await persistUsers()

  return user
}

export function saveRefreshToken(tokenId, userId) {
  refreshTokens.set(tokenId, {
    userId,
    createdAt: Date.now(),
  })
}

export function getRefreshTokenRecord(tokenId) {
  return refreshTokens.get(tokenId) ?? null
}

export function deleteRefreshToken(tokenId) {
  refreshTokens.delete(tokenId)
}
