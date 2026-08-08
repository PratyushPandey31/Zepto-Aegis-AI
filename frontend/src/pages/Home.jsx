import { useEffect, useRef, useState, useCallback } from 'react'
import Dashboard from '../components/Dashboard'
import TicketDetail from '../components/TicketDetail'
import { getDashboard, getTickets, getTicket } from '../api'
import { startLiveFeed, stopLiveFeed, seedInitialTickets } from '../simulation/liveFeed'

export default function Home({ session, onLogout }) {
  const [metrics, setMetrics] = useState({ total_tickets: 0, auto_resolved: 0, needs_human: 0, auto_resolution_rate: 0 })
  const [tickets, setTickets] = useState([])
  const [openTicketId, setOpenTicketId] = useState(null)
  const [openTicket, setOpenTicket] = useState(null)
  const [newestId, setNewestId] = useState(null)
  const [isLive, setIsLive] = useState(true)
  const seeded = useRef(false)
  const stopRef = useRef(null)

  const refreshFromApi = useCallback(async () => {
    const [m, t] = await Promise.all([getDashboard(), getTickets()])
    setMetrics(m)
    setTickets(t)
  }, [])

  // Seed a handful of tickets on first mount so the dashboard isn't empty,
  // matching how a real deployment would already have new_tickets.csv processed.
  useEffect(() => {
    if (seeded.current) return
    seeded.current = true
    seedInitialTickets(6)
    refreshFromApi()
  }, [refreshFromApi])

  // Live simulation loop: every few seconds a "new" ticket arrives and runs
  // through the same pipeline the real backend's /process endpoint will.
  useEffect(() => {
    if (isLive) {
      stopRef.current = startLiveFeed((decisionObject) => {
        setNewestId(decisionObject.ticket_id)
        refreshFromApi()
      }, 5000)
    } else if (stopRef.current) {
      stopRef.current()
    }
    return () => stopLiveFeed()
  }, [isLive, refreshFromApi])

  useEffect(() => {
    if (!openTicketId) {
      setOpenTicket(null)
      return
    }
    getTicket(openTicketId).then(setOpenTicket)
  }, [openTicketId, tickets])

  const autoTickets = tickets.filter((t) => t.decision === 'auto_resolved')
  const humanTickets = tickets.filter((t) => t.decision === 'needs_human')

  return (
    <div className="min-h-screen">
      <TopBar session={session} onLogout={onLogout} />
      <Dashboard
        metrics={metrics}
        autoTickets={autoTickets}
        humanTickets={humanTickets}
        newestId={newestId}
        onOpenTicket={setOpenTicketId}
        isLive={isLive}
        onToggleLive={() => setIsLive((v) => !v)}
      />
      {openTicket && (
        <TicketDetail
          ticket={openTicket}
          onClose={() => setOpenTicketId(null)}
          onUpdated={(updated) => {
            setOpenTicket(updated)
            refreshFromApi()
          }}
        />
      )}
    </div>
  )
}

function TopBar({ session, onLogout }) {
  return (
    <div className="border-b border-base-700 bg-base-950/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-violet-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">Z</span>
          </div>
          <span className="font-display text-sm font-semibold text-ink-50 tracking-tight">zepto support</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-ink-50 leading-tight">{session.name}</p>
            <p className="text-[10px] text-ink-400 leading-tight">{session.role}</p>
          </div>
          <button
            onClick={onLogout}
            className="text-xs text-ink-400 hover:text-ink-50 border border-base-700 hover:border-base-600 rounded-md px-3 py-1.5 transition"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}
