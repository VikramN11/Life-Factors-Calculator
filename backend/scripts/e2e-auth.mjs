const API = process.env.API_URL ?? 'http://localhost:5000/api'

let cookies = ''

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
      ...(cookies ? { Cookie: cookies } : {}),
    },
  })

  const setCookie = response.headers.getSetCookie?.() ?? []
  if (setCookie.length) {
    cookies = setCookie.map((entry) => entry.split(';')[0]).join('; ')
  }

  const data = await response.json().catch(() => ({}))
  return { status: response.status, data }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

async function run() {
  const email = `e2e_${Date.now()}@example.com`
  const password = 'Test@12345'
  const name = 'E2E User'

  console.log('1. Health check')
  const health = await fetch(`${API.replace('/api', '')}/api/health`)
  assert(health.ok, 'Health check failed')

  console.log('2. Register')
  const register = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
  assert([200, 201].includes(register.status), `Register failed: ${register.status}`)
  assert(register.data.user?.email === email, 'Register user mismatch')

  console.log('3. Login')
  cookies = ''
  const login = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  assert(login.status === 200, `Login failed: ${login.status}`)
  assert(login.data.accessToken, 'Missing access token')
  const accessToken = login.data.accessToken

  console.log('4. Current user')
  const me = await request('/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  assert(me.status === 200, `Me failed: ${me.status}`)
  assert(me.data.email === email, 'Me email mismatch')

  console.log('5. Refresh token cookie')
  const refresh = await request('/auth/refresh', { method: 'POST' })
  assert(refresh.status === 200, `Refresh failed: ${refresh.status}`)
  assert(refresh.data.accessToken, 'Missing refreshed access token')

  console.log('6. Logout')
  const logout = await request('/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${refresh.data.accessToken}` },
  })
  assert(logout.status === 200, `Logout failed: ${logout.status}`)

  console.log('7. Refresh blocked after logout')
  cookies = ''
  const refreshAfterLogout = await request('/auth/refresh', { method: 'POST' })
  assert(
    refreshAfterLogout.status === 401,
    `Expected refresh to fail after logout, got ${refreshAfterLogout.status}`,
  )

  console.log('All backend E2E checks passed.')
}

run().catch((error) => {
  console.error('E2E test failed:', error.message)
  process.exit(1)
})
