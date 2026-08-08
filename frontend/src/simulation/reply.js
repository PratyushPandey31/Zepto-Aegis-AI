// Mirrors backend/services/reply.py (template strategy — default, zero
// dependencies). Takes the final decision object only; never chooses the
// action or amount itself. The optional LLM strategy (reply_llm.py) would
// consume the exact same input/output shape and can swap in silently.

const TEMPLATES = {
  redelivery: () => `We're sorry about the mix-up with your order. We've arranged a free redelivery of the correct item(s) — no action needed on your end.`,
  full_refund: (amt) => `We're sorry for the trouble. A full refund of ₹${amt} has been processed to your original payment method and should reflect within 3–5 business days.`,
  partial_refund: (amt) => `We're sorry about the item quality issue. A partial refund of ₹${amt} has been issued for the affected item.`,
  refund_reissue: (amt) => `We've corrected the billing on this order and refunded the excess amount of ₹${amt} to your original payment method.`,
  coupon: (amt) => `We're sorry for the delay. As an apology, we've added a ₹${amt} coupon to your account for your next order.`,
  escalation: () => `Thank you for flagging this. We've escalated your report to our operations team, who will follow up with you directly.`,
  apology_no_action: () => `Thank you for reaching out, and we're sorry for the inconvenience. We've noted your feedback for our team.`,
  needs_human: () => `Thanks for reaching out — we've forwarded this to our support team for a closer look, and someone will get back to you shortly.`,
}

export function generateReply(decisionObject) {
  if (decisionObject.decision === 'needs_human') {
    return TEMPLATES.needs_human()
  }
  const template = TEMPLATES[decisionObject.action] || TEMPLATES.apology_no_action
  return template(decisionObject.amount)
}
