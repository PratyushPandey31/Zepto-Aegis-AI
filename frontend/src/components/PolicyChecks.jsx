const CHECK_LABELS = {
  order_exists: 'Order exists',
  order_not_cancelled: 'Order status compatible',
  refund_within_order_value: 'Refund within order value',
  evidence_strength: 'Evidence strength',
  agreement: 'Precedent agreement',
  confidence_threshold: 'Confidence threshold',
}

export default function PolicyChecks({ checks, reasons }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {Object.entries(checks || {}).map(([key, ok]) => (
          <div
            key={key}
            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs ${
              ok ? 'border-signal-auto/25 bg-signal-autodim/60 text-ink-50' : 'border-signal-alert/30 bg-signal-alert/10 text-ink-50'
            }`}
          >
            <span
              className={`shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                ok ? 'bg-signal-auto text-base-950' : 'bg-signal-alert text-base-950'
              }`}
            >
              {ok ? '✓' : '✕'}
            </span>
            {CHECK_LABELS[key] || key}
          </div>
        ))}
      </div>

      {reasons?.length > 0 && (
        <div className="pt-1">
          <p className="text-[11px] uppercase tracking-wider text-ink-400 mb-1.5">Why this decision</p>
          <ul className="space-y-1">
            {reasons.map((r, i) => (
              <li key={i} className="text-xs text-ink-200 flex gap-2">
                <span className="text-violet-400 shrink-0">·</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
