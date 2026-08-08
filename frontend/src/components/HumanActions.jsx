import { useState } from 'react'
import { approveTicket, overrideTicket } from '../api'

const ACTIONS = [
  { value: 'redelivery', label: 'Redelivery' },
  { value: 'full_refund', label: 'Full refund' },
  { value: 'partial_refund', label: 'Partial refund' },
  { value: 'refund_reissue', label: 'Refund reissue' },
  { value: 'coupon', label: 'Coupon' },
  { value: 'escalation', label: 'Escalation' },
  { value: 'apology_no_action', label: 'Apology, no action' },
]

export default function HumanActions({ ticket, onUpdated }) {
  const [overriding, setOverriding] = useState(false)
  const [action, setAction] = useState(ticket.action || 'redelivery')
  const [amount, setAmount] = useState(ticket.amount || '')
  const [busy, setBusy] = useState(false)

  async function handleApprove() {
    setBusy(true)
    try {
      const updated = await approveTicket(ticket.ticket_id)
      onUpdated(updated)
    } finally {
      setBusy(false)
    }
  }

  async function handleOverride() {
    setBusy(true)
    try {
      const updated = await overrideTicket(ticket.ticket_id, action, amount ? Number(amount) : null)
      onUpdated(updated)
      setOverriding(false)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="rounded-lg border border-signal-human/30 bg-signal-humandim/40 p-4 space-y-3">
      <p className="text-[11px] uppercase tracking-wider text-signal-human">Needs your review</p>

      {!overriding ? (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleApprove}
            disabled={busy}
            className="px-4 py-2 rounded-md bg-signal-auto text-base-950 text-sm font-medium hover:brightness-110 transition disabled:opacity-50"
          >
            Approve suggested action
          </button>
          <button
            onClick={() => setOverriding(true)}
            disabled={busy}
            className="px-4 py-2 rounded-md border border-base-600 text-ink-50 text-sm font-medium hover:bg-base-800 transition disabled:opacity-50"
          >
            Override
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="bg-base-900 border border-base-600 rounded-md px-3 py-2 text-sm text-ink-50 focus:outline-none focus:ring-1 focus:ring-violet-400"
            >
              {ACTIONS.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Amount (₹, if applicable)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-base-900 border border-base-600 rounded-md px-3 py-2 text-sm text-ink-50 w-48 focus:outline-none focus:ring-1 focus:ring-violet-400"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleOverride}
              disabled={busy}
              className="px-4 py-2 rounded-md bg-violet-500 text-white text-sm font-medium hover:brightness-110 transition disabled:opacity-50"
            >
              Confirm override
            </button>
            <button
              onClick={() => setOverriding(false)}
              disabled={busy}
              className="px-4 py-2 rounded-md border border-base-600 text-ink-200 text-sm hover:bg-base-800 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
