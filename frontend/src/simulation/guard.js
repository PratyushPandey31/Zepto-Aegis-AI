// Mirrors backend/services/policy.py — the single source of truth for
// "is this action allowed." Never duplicated in the executor or the UI.
// Checks are ANDed, never OR'd: one failure routes to human regardless of
// how strong every other signal is.

import { THRESHOLDS, REFUND_ACTIONS } from './config'

export function estimateRefund(order) {
  if (!order) return 0
  return Math.round((order.value_inr / Math.max(1, order.items)) * order.items * 100) / 100
  // (kept as order.value_inr for simplicity — full order value is the refund basis
  // for full_refund; partial/refund_reissue use a per-item estimate below)
}

export function runGuard({ candidateAction, confidence, topSimilarity, actionConsensus, order, refundAmount }) {
  const checks = {}
  const failReasons = []

  checks.order_exists = Boolean(order)
  if (!checks.order_exists) failReasons.push('order not found')

  const orderCancelled = order?.status === 'cancelled'
  checks.order_not_cancelled = !(orderCancelled && candidateAction === 'redelivery')
  if (!checks.order_not_cancelled) failReasons.push('redelivery not valid on a cancelled order')

  const needsRefundCap = REFUND_ACTIONS.has(candidateAction)
  checks.refund_within_order_value = !needsRefundCap || !order || refundAmount <= order.value_inr
  if (!checks.refund_within_order_value) failReasons.push('refund exceeds order value')

  checks.evidence_strength = topSimilarity >= THRESHOLDS.similarity
  if (!checks.evidence_strength) failReasons.push('similarity too low')

  checks.agreement = actionConsensus >= THRESHOLDS.consensus
  if (!checks.agreement) failReasons.push('precedents disagree')

  checks.confidence_threshold = confidence >= THRESHOLDS.confidence
  if (!checks.confidence_threshold) failReasons.push('confidence below threshold')

  const passed = Object.values(checks).every(Boolean)
  return { passed, checks, failReasons }
}
