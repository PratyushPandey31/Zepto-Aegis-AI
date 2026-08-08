// This is the client-side stand-in for `POST /api/tickets/{id}/process` —
// it wires Retrieval -> Decision Engine -> Guard -> Executor -> Reply ->
// Audit Log exactly the way backend/api/tickets.py will, and returns the
// SAME Decision Object shape documented in product-spec §3.8. Nothing in
// components/ or pages/ needs to change when this function's body is
// replaced by a real axios POST — see src/api.js.

import { buildRetriever } from './retrieval'
import { decide } from './decisionEngine'
import { runGuard, estimateRefund } from './guard'
import { runAction } from './actions'
import { generateReply } from './reply'
import { RESOLVED_TICKETS, ORDERS } from './seedData'

const retrieve = buildRetriever(RESOLVED_TICKETS)

const REASON_LABELS = {
  order_exists: { pass: 'Order found and verified', fail: 'Order not found' },
  order_not_cancelled: { pass: 'Order status compatible with candidate action', fail: 'Redelivery not valid on a cancelled order' },
  refund_within_order_value: { pass: 'Refund does not exceed order value', fail: 'Refund exceeds order value' },
  evidence_strength: { pass: 'High similarity to historical cases', fail: 'Similarity to past cases too low' },
  agreement: { pass: 'Precedents agree on the resolution', fail: 'Precedents disagree on the resolution' },
  confidence_threshold: { pass: 'Overall confidence above threshold', fail: 'Overall confidence below threshold' },
}

function buildReasonList(checks) {
  return Object.entries(checks).map(([key, ok]) => (ok ? REASON_LABELS[key].pass : REASON_LABELS[key].fail))
}

let auditLog = []
let ticketCounter = 1000

export function resetAuditLog() {
  auditLog = []
}

export function getAuditLog(ticketId) {
  return auditLog.filter((entry) => entry.ticket_id === ticketId)
}

export function processTicket({ description, order_id, ticket_id }) {
  const id = ticket_id || `T-${++ticketCounter}`
  const order = ORDERS[order_id]

  const precedents = retrieve(description, 3)
  const decisionCore = decide(precedents)

  const refundAmount = order
    ? Math.round((order.value_inr / order.items) * 100) / 100
    : 0
  const isFullRefund = decisionCore.candidate_action === 'full_refund'
  const amount = isFullRefund ? order?.value_inr ?? 0 : refundAmount

  const guardResult = runGuard({
    candidateAction: decisionCore.candidate_action,
    confidence: decisionCore.confidence,
    topSimilarity: decisionCore.top_similarity,
    actionConsensus: decisionCore.action_consensus,
    order,
    refundAmount: amount,
  })

  const decisionLabel = guardResult.passed ? 'auto_resolved' : 'needs_human'

  let executedAction = null
  if (guardResult.passed) {
    executedAction = runAction(decisionCore.candidate_action, order_id, amount)
  }

  const decisionObject = {
    ticket_id: id,
    description,
    order_id,
    decision: decisionLabel,
    action: decisionCore.candidate_action,
    amount: ['coupon', ...['full_refund', 'partial_refund', 'refund_reissue']].includes(decisionCore.candidate_action)
      ? amount
      : null,
    confidence: decisionCore.confidence,
    similarity: decisionCore.top_similarity,
    action_consensus: decisionCore.action_consensus,
    precedents,
    order_facts: order || null,
    policy_checks: guardResult.checks,
    reason: buildReasonList(guardResult.checks),
    executed: executedAction,
    reply: '',
    timestamp: new Date().toISOString(),
  }
  decisionObject.reply = generateReply(decisionObject)

  auditLog.push({
    ticket_id: id,
    type: 'ai_decision',
    decision: decisionObject,
    timestamp: decisionObject.timestamp,
  })

  return decisionObject
}

export function approveTicket(decisionObject) {
  const updated = { ...decisionObject, decision: 'auto_resolved', human_reviewed: true }
  if (!updated.executed) {
    updated.executed = runAction(updated.action, updated.order_id, updated.amount)
  }
  auditLog.push({
    ticket_id: updated.ticket_id,
    type: 'human_approve',
    decision: updated,
    timestamp: new Date().toISOString(),
  })
  return updated
}

export function overrideTicket(decisionObject, newAction, newAmount) {
  const order = ORDERS[decisionObject.order_id]
  const amount = newAmount ?? decisionObject.amount
  const executed = runAction(newAction, decisionObject.order_id, amount)
  const updated = {
    ...decisionObject,
    action: newAction,
    amount,
    decision: 'auto_resolved',
    human_reviewed: true,
    overridden: true,
    executed,
    reply: generateReply({ decision: 'auto_resolved', action: newAction, amount }),
    order_facts: order || decisionObject.order_facts,
    timestamp: new Date().toISOString(),
  }
  auditLog.push({
    ticket_id: updated.ticket_id,
    type: 'human_override',
    decision: updated,
    references: decisionObject.timestamp,
    timestamp: updated.timestamp,
  })
  return updated
}
