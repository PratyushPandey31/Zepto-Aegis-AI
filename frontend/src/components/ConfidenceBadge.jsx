export default function ConfidenceBadge({ value, size = 'md' }) {
  const pct = Math.round((value || 0) * 100)
  const tone =
    pct >= 85 ? 'text-signal-auto border-signal-auto/40 bg-signal-autodim' :
    pct >= 60 ? 'text-signal-human border-signal-human/40 bg-signal-humandim' :
    'text-signal-alert border-signal-alert/40 bg-signal-alert/10'

  const sizing = size === 'sm' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-mono tabular ${sizing} ${tone}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {pct}%
    </span>
  )
}
