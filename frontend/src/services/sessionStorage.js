// Same keys as the original site, so existing sign-ins carry over.
const KEYS = ['session_token', 'username', 'email', 'demo_mode']

export function readSession() {
  for (const storage of [sessionStorage, localStorage]) {
    const token = storage.getItem('session_token')
    if (token) {
      return {
        token,
        username: storage.getItem('username') ?? '',
        email: storage.getItem('email') ?? '',
        isDemo: storage.getItem('demo_mode') === 'true',
      }
    }
  }
  return null
}

export function clearSession() {
  for (const storage of [sessionStorage, localStorage]) {
    for (const key of KEYS) storage.removeItem(key)
  }
}

export function writeSession({ token, username, email, isDemo }, { remember }) {
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem('session_token', token)
  storage.setItem('username', username)
  storage.setItem('email', email)
  if (isDemo) storage.setItem('demo_mode', 'true')
}
