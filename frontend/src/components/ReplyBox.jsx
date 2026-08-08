export default function ReplyBox({ reply }) {
  return (
    <div className="rounded-lg border border-base-700 bg-base-900/60 p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
        <p className="text-[11px] uppercase tracking-wider text-ink-400">Drafted reply to customer</p>
      </div>
      <p className="text-sm text-ink-50 leading-relaxed font-body">{reply}</p>
    </div>
  )
}
