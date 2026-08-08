import TicketCard from './TicketCard'

export default function Dashboard({ metrics, autoTickets, humanTickets, newestId, onOpenTicket, isLive, onToggleLive }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-violet-400 mb-1.5">Zepto Support Operations</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink-50">Resolution Manager</h1>
        </div>
        <button
          onClick={onToggleLive}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition self-start sm:self-auto ${
            isLive
              ? 'border-signal-auto/40 bg-signal-autodim text-signal-auto'
              : 'border-base-600 text-ink-400 hover:text-ink-50'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-signal-auto animate-pulseDot' : 'bg-ink-600'}`} />
          {isLive ? 'Live simulation running' : 'Live simulation paused'}
        </button>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <MetricCard label="Tickets processed" value={metrics.total_tickets} />
        <MetricCard label="Auto resolved" value={metrics.auto_resolved} tone="auto" />
        <MetricCard label="Needs human" value={metrics.needs_human} tone="human" />
        <MetricCard label="Auto-resolution rate" value={`${metrics.auto_resolution_rate}%`} tone="violet" />
      </div>

      {/* Two-lane board */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Lane
          title="Auto Resolved"
          icon="🤖"
          tone="auto"
          count={autoTickets.length}
          tickets={autoTickets}
          newestId={newestId}
          onOpenTicket={onOpenTicket}
          emptyLabel="No tickets auto-resolved yet — they'll appear here as the pipeline clears them."
        />
        <Lane
          title="Needs Human"
          icon="👤"
          tone="human"
          count={humanTickets.length}
          tickets={humanTickets}
          newestId={newestId}
          onOpenTicket={onOpenTicket}
          emptyLabel="No tickets waiting on a human right now."
        />
      </div>
    </div>
  )
}

function MetricCard({ label, value, tone }) {
  const toneClass =
    tone === 'auto' ? 'text-signal-auto' : tone === 'human' ? 'text-signal-human' : tone === 'violet' ? 'text-violet-300' : 'text-ink-50'
  return (
    <div className="rounded-xl border border-base-700 bg-base-900/60 px-4 py-3.5 shadow-card">
      <p className={`font-display text-2xl font-semibold tabular ${toneClass}`}>{value}</p>
      <p className="text-[11px] text-ink-400 mt-1">{label}</p>
    </div>
  )
}

function Lane({ title, icon, tone, count, tickets, newestId, onOpenTicket, emptyLabel }) {
  const headerTone = tone === 'auto' ? 'text-signal-auto' : 'text-signal-human'
  return (
    <div className="rounded-2xl border border-base-700 bg-base-900/30 flex flex-col min-h-[420px]">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-base-700">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <h3 className={`font-display text-sm font-semibold ${headerTone}`}>{title}</h3>
        </div>
        <span className="font-mono text-xs text-ink-400 tabular">{count}</span>
      </div>
      <div className="flex-1 p-3 space-y-2.5 overflow-y-auto max-h-[560px]">
        {tickets.length === 0 ? (
          <p className="text-xs text-ink-400 px-2 py-6 text-center">{emptyLabel}</p>
        ) : (
          tickets.map((t) => (
            <TicketCard
              key={t.ticket_id}
              ticket={t}
              isNew={t.ticket_id === newestId}
              onClick={() => onOpenTicket(t.ticket_id)}
            />
          ))
        )}
      </div>
    </div>
  )
}
