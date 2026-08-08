const ACTION_LABELS = {
  redelivery: 'Redelivery',
  full_refund: 'Full refund',
  partial_refund: 'Partial refund',
  refund_reissue: 'Refund reissue',
  escalation: 'Escalation',
  apology_no_action: 'Apology, no action',
  coupon: 'Coupon',
}

export default function PrecedentCard({ precedent, rank }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-base-700 bg-base-900/60 px-3 py-2.5">
      <span className="font-mono text-[11px] text-ink-400 w-5">#{rank}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-violet-300">{precedent.ticket_id}</span>
          <span className="text-[11px] text-ink-400">→ {ACTION_LABELS[precedent.action] || precedent.action}</span>
        </div>
        {precedent.note && <p className="text-[11px] text-ink-400 truncate mt-0.5">{precedent.note}</p>}
      </div>
      <div className="text-right shrink-0">
        <div className="font-mono text-xs tabular text-ink-50">{Math.round(precedent.similarity * 100)}%</div>
        <div className="text-[10px] text-ink-400">CSAT {precedent.csat}/5</div>
      </div>
    </div>
  )
}
