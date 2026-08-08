// Mirrors backend/services/actions.py — pure functions, no real payment or
// logistics systems touched. Does no validation of its own: the Guard already
// decided, the executor only performs. Never call these directly from the UI;
// go through api.js so the real backend can take over transparently.

export function refund(orderId, amount) {
  return { status: 'success', action: 'refund', order_id: orderId, amount }
}

export function redeliver(orderId) {
  return { status: 'success', action: 'redelivery', order_id: orderId }
}

export function issueCoupon(orderId, value) {
  return { status: 'success', action: 'coupon', order_id: orderId, value }
}

export function escalate(orderId) {
  return { status: 'success', action: 'escalation', order_id: orderId }
}

export function apologyOnly(orderId) {
  return { status: 'success', action: 'apology_no_action', order_id: orderId }
}

export function runAction(action, orderId, amount) {
  switch (action) {
    case 'full_refund':
    case 'partial_refund':
    case 'refund_reissue':
      return refund(orderId, amount)
    case 'redelivery':
      return redeliver(orderId)
    case 'coupon':
      return issueCoupon(orderId, amount || 50)
    case 'escalation':
      return escalate(orderId)
    case 'apology_no_action':
    default:
      return apologyOnly(orderId)
  }
}
