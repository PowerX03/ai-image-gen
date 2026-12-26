import { API_URL, NGROK_HEADERS } from './config.js'

const TIMEOUT_MS = 3000
const DEMO_USERS_KEY = 'demo_users'
const DEMO_ACCOUNT = { username: 'demo', email: 'demo@example.com', password: 'demo123' }

/** Returns the parsed response, or null when the backend cannot be reached. */
async function postAuth(path, fields) {
  const body = new FormData()
  for (const [key, value] of Object.entries(fields)) body.append(key, value)
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      body,
      headers: NGROK_HEADERS,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    return await response.json()
  } catch {
    return null
  }
}

function readDemoUsers() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_USERS_KEY)) ?? {}
  } catch {
    return {}
  }
}

function findDemoUser(identifier, password) {
  return [DEMO_ACCOUNT, ...Object.values(readDemoUsers())].find(
    (user) =>
      (user.username === identifier || user.email === identifier) && user.password === password,
  )
}

/**
 * Signs in against the backend, falling back to the browser-only demo accounts.
 * Resolves to the new session.
 */
export async function login({ identifier, password }) {
  const data = await postAuth('/login', { username: identifier, password })

  if (data?.success && data.user?.session_token) {
    const { session_token: token, username, email } = data.user
    return { token, username, email, isDemo: false }
  }

  const demoUser = findDemoUser(identifier, password)
  if (demoUser) {
    const { username, email } = demoUser
    return { token: `demo-${Date.now()}`, username, email, isDemo: true }
  }

  throw new Error(
    data?.message || 'Invalid credentials. Try: username "demo" password "demo123"',
  )
}

/** Registers with the backend, or in localStorage when it is offline. */
export async function register({ firstName, lastName, email, password }) {
  const username = email.split('@')[0].toLowerCase()
  const fullName = `${firstName} ${lastName}`
  const data = await postAuth('/register', { username, email, password, full_name: fullName })

  if (data?.success) return { isDemo: false }
  if (data) throw new Error(data.message || 'Registration failed. Please try again.')

  const users = readDemoUsers()
  if (users[email] || Object.values(users).some((user) => user.username === username)) {
    throw new Error('Username or email already exists (Demo Mode)')
  }
  // Demo mode only: these accounts never leave this browser and are not secure.
  users[email] = { username, email, password, fullName, createdAt: new Date().toISOString() }
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users))
  return { isDemo: true }
}

/** Invalidates the session on the server. Failure is harmless: tokens expire on their own. */
export async function logout(token) {
  try {
    await fetch(`${API_URL}/logout`, {
      method: 'POST',
      headers: { ...NGROK_HEADERS, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch {
    // Offline: the local session is cleared either way.
  }
}
