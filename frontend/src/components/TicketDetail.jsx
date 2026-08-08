import ConfidenceBadge from './ConfidenceBadge'
import PrecedentCard from './PrecedentCard'
import PolicyChecks from './PolicyChecks'
import ReplyBox from './ReplyBox'
import HumanActions from './HumanActions'

const ACTION_LABELS = {
  redelivery: 'Redelivery',
  full_refund: 'Full refund',
  partial_refund: 'Partial refund',
  refund_reissue: 'Refund reissue',
  escalation: 'Escalation',
  apology_no_action: 'Apology, no action',
  coupon: 'Coupon',
}

// This single component renders EVERY state — auto_resolved, needs_human,
// and just-overridden — driven only by the `decision` field on the object
// the API returns, per product-spec §3.8. It never re-derives anything.
export default function TicketDetail({ ticket, onClose, onUpdated }) {
  if (!ticket) return null
  const isAuto = ticket.decision === 'auto_resolved'

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-base-950/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl h-full bg-base-900 border-l border-base-700 overflow-y-auto animate-rise">
        <div className="sticky top-0 bg-base-900/95 backdrop-blur border-b border-base-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-mono text-sm text-ink-50">{ticket.ticket_id}</h2>
              <span
                className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-medium ${
                  isAuto ? 'bg-signal-autodim text-signal-auto' : 'bg-signal-humandim text-signal-human'
                }`}
              >
                {isAuto ? 'Auto-resolved' : 'Needs human'}
              </span>
              {ticket.overridden && (
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 font-medium">
                  Overridden
                </span>
              )}
            </div>
            <p className="text-[11px] text-ink-400 mt-0.5">{new Date(ticket.timestamp).toLocaleString()}</p>
          </div>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-50 text-xl leading-none px-2">×</button>
        </div>

        <div className="p-6 space-y-6">
          {/* Customer issue + order */}
          <section>
            <p className="text-[11px] uppercase tracking-wider text-ink-400 mb-1.5">Customer issue</p>
            <p className="text-base text-ink-50 capitalize leading-relaxed">{ticket.description}</p>
            <div className="flex items-center gap-4 mt-3 text-xs text-ink-400 font-mono">
              <span>{ticket.order_id}</span>
              {ticket.order_facts && (
                <>
                  <span className="text-base-600">|</span>
                  <span className="capitalize">{ticket.order_facts.status}</span>
                  <span className="text-base-600">|</span>
                  <span>₹{ticket.order_facts.value_inr} · {ticket.order_facts.items} items</span>
                </>
              )}
            </div>
          </section>

          {/* Decision summary */}
          <section className="rounded-xl border border-base-700 bg-base-850 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-wider text-ink-400">Decision</p>
              <ConfidenceBadge value={ticket.confidence} />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-display font-semibold text-ink-50">
                {ACTION_LABELS[ticket.action] || ticket.action}
              </span>
              {ticket.amount ? <span className="font-mono text-lg text-signal-auto">₹{ticket.amount}</span> : null}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 text-center">
              <div>
                <p className="font-mono text-sm tabular text-ink-50">{Math.round(ticket.similarity * 100)}%</p>
                <p className="text-[10px] text-ink-400 mt-0.5">Similarity</p>
              </div>
              <div>
                <p className="font-mono text-sm tabular text-ink-50">{Math.round(ticket.action_consensus * 100)}%</p>
                <p className="text-[10px] text-ink-400 mt-0.5">Consensus</p>
              </div>
              <div>
                <p className="font-mono text-sm tabular text-ink-50">{Math.round(ticket.confidence * 100)}%</p>
                <p className="text-[10px] text-ink-400 mt-0.5">Confidence</p>
              </div>
            </div>
          </section>

          {/* Precedents */}
          <section>
            <p className="text-[11px] uppercase tracking-wider text-ink-400 mb-2">Closest past cases</p>
            <div className="space-y-2">
              {ticket.precedents?.map((p, i) => (
                <PrecedentCard key={p.ticket_id} precedent={p} rank={i + 1} />
              ))}
            </div>
          </section>

          {/* Policy checks + reasons */}
          <section>
            <p className="text-[11px] uppercase tracking-wider text-ink-400 mb-2">Safety checks</p>
            <PolicyChecks checks={ticket.policy_checks} reasons={ticket.reason} />
          </section>

          {/* Reply */}
          <section>
            <ReplyBox reply={ticket.reply} />
          </section>

          {/* Human controls, only for the human lane */}
          {!isAuto && <HumanActions ticket={ticket} onUpdated={onUpdated} />}
        </div>
      </div>
    </div>
  )
}
