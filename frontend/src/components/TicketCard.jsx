import ConfidenceBadge from './ConfidenceBadge'

const ACTION_LABELS = {
  redelivery: 'Redelivery',
  full_refund: 'Full refund',
  partial_refund: 'Partial refund',
  refund_reissue: 'Refund reissue',
  escalation: 'Escalation',
  apology_no_action: 'Apology',
  coupon: 'Coupon',
}

export default function TicketCard({ ticket, onClick, isNew }) {
  const isAuto = ticket.decision === 'auto_resolved'
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border bg-base-900/70 p-3.5 hover:border-violet-400/40 hover:bg-base-900 transition group ${
        isAuto ? 'border-base-700' : 'border-signal-human/25'
      } ${isNew ? 'animate-rise' : ''}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="font-mono text-[11px] text-ink-400 group-hover:text-violet-300 transition">{ticket.ticket_id}</span>
        <ConfidenceBadge value={ticket.confidence} size="sm" />
      </div>
      <p className="text-sm text-ink-50 leading-snug line-clamp-2 mb-2.5 capitalize">{ticket.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-ink-400">{ticket.order_id}</span>
        {isAuto ? (
          <span className="text-[11px] text-signal-auto font-medium">
            {ACTION_LABELS[ticket.action] || ticket.action}{ticket.amount ? ` ₹${ticket.amount}` : ''}
          </span>
        ) : (
          <span className="text-[11px] text-signal-human font-medium">{ticket.reason?.[ticket.reason.length - 1] || 'Needs review'}</span>
        )}
      </div>
    </button>
  )
}
