// ============================================================================
// AUTH LAYER — frontend-only for now (no backend auth endpoint exists yet
// per the product spec, which starts at the API layer's ticket endpoints).
// Kept in its own module, same pattern as api.js, so wiring up a real
// `POST /api/auth/login` later means changing the body of `login()` only —
// every component below (Login.jsx, App.jsx) keeps calling the same function.
// ============================================================================

const SESSION_KEY = 'zepto_support_session'

// Demo credential set standing in for a real user directory. Any of these
// pairs (or leave blank and hit "Continue as Guest") gets you in.
const DEMO_USERS = [
  { username: 'agent.priya', password: 'zepto123', name: 'Priya Nair', role: 'Support Agent' },
  { username: 'agent.ravi', password: 'zepto123', name: 'Ravi Menon', role: 'Support Agent' },
  { username: 'admin', password: 'admin123', name: 'Admin', role: 'Ops Lead' },
]

export async function login(username, password) {
  // Simulated latency so the UI's loading state has something real to show —
  // swap this whole function body for an axios POST to /api/auth/login later.
  await new Promise((r) => setTimeout(r, 550))

  const match = DEMO_USERS.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
  )
  if (!match) {
    throw new Error('Invalid username or password')
  }
  const session = {
    name: match.name,
    role: match.role,
    username: match.username,
    loggedInAt: new Date().toISOString(),
    token: `demo-session-${Math.random().toString(36).slice(2)}`,
  }
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export async function loginAsGuest() {
  await new Promise((r) => setTimeout(r, 350))
  const session = {
    name: 'Guest Reviewer',
    role: 'Observer',
    username: 'guest',
    loggedInAt: new Date().toISOString(),
    token: `demo-session-guest-${Math.random().toString(36).slice(2)}`,
  }
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const DEMO_CREDENTIAL_HINT = 'agent.priya / zepto123'
