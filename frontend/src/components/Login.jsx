import { useState } from 'react'
import { login, loginAsGuest, DEMO_CREDENTIAL_HINT } from '../auth'

export default function Login({ onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const session = await login(username, password)
      onSuccess(session)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleGuest() {
    setBusy(true)
    setError('')
    try {
      const session = await loginAsGuest()
      onSuccess(session)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <BackgroundTrace />

      <div className="relative w-full max-w-sm">
        {/* Signature mark: three converging precedent-dots, echoing the top-3 retrieval concept */}
        <div className="flex justify-center mb-6">
          <ConsensusMark />
        </div>

        <div className="text-center mb-8">
          <p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-2">Zepto Support Operations</p>
          <h1 className="font-display text-2xl font-semibold text-ink-50">Resolution Manager</h1>
          <p className="text-xs text-ink-400 mt-2">Sign in to review tickets the system couldn't confidently close on its own.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-base-700 bg-base-900/60 p-6 shadow-card backdrop-blur">
          <div>
            <label className="text-[11px] uppercase tracking-wider text-ink-400 mb-1.5 block">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="agent.priya"
              autoComplete="username"
              className="w-full bg-base-950 border border-base-600 rounded-lg px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-ink-600 focus:outline-none focus:ring-1 focus:ring-violet-400 focus:border-violet-400 transition"
            />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-wider text-ink-400 mb-1.5 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full bg-base-950 border border-base-600 rounded-lg px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-ink-600 focus:outline-none focus:ring-1 focus:ring-violet-400 focus:border-violet-400 transition"
            />
          </div>

          {error && (
            <p className="text-xs text-signal-alert bg-signal-alert/10 border border-signal-alert/25 rounded-md px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full bg-violet-500 hover:brightness-110 text-white text-sm font-medium rounded-lg py-2.5 transition disabled:opacity-50 mt-1"
          >
            {busy ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-base-700" />
            <span className="text-[10px] text-ink-600 uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-base-700" />
          </div>

          <button
            type="button"
            onClick={handleGuest}
            disabled={busy}
            className="w-full border border-base-600 hover:bg-base-800 text-ink-50 text-sm font-medium rounded-lg py-2.5 transition disabled:opacity-50"
          >
            Continue as guest reviewer
          </button>
        </form>

        <p className="text-center text-[11px] text-ink-600 mt-4 font-mono">
          demo credentials: {DEMO_CREDENTIAL_HINT}
        </p>
      </div>
    </div>
  )
}

function ConsensusMark() {
  return (
    <svg width="72" height="52" viewBox="0 0 72 52" fill="none">
      <line x1="36" y1="34" x2="14" y2="12" stroke="#324A3D" strokeWidth="1.5" />
      <line x1="36" y1="34" x2="36" y2="8" stroke="#324A3D" strokeWidth="1.5" />
      <line x1="36" y1="34" x2="58" y2="12" stroke="#324A3D" strokeWidth="1.5" />
      <circle cx="14" cy="12" r="4" fill="#8B5CF6" opacity="0.55" />
      <circle cx="36" cy="8" r="4" fill="#8B5CF6" opacity="0.8" />
      <circle cx="58" cy="12" r="4" fill="#8B5CF6" opacity="0.55" />
      <circle cx="36" cy="34" r="7" fill="#4ADE9A" className="animate-pulseDot" />
    </svg>
  )
}

function BackgroundTrace() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(#4C6B58 1px, transparent 1px), linear-gradient(90deg, #4C6B58 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
    </div>
  )
}
