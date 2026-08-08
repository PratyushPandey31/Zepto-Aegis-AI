// Seed data standing in for resolved_tickets.csv / orders_context.csv / new_tickets.csv
// until the real FastAPI backend + CSVs are wired in (see src/api.js).
// Shape mirrors the CSVs described in the product spec exactly, so swapping
// this out for a real API response later requires no field renaming.

export const RESOLVED_TICKETS = [
  { ticket_id: 'H-1000', description: 'milk packet missing from my order', action: 'redelivery', note: 'missing item re-sent', csat: 5 },
  { ticket_id: 'H-1007', description: 'the milk was missing when the order arrived', action: 'redelivery', note: 'missing item re-sent', csat: 4 },
  { ticket_id: 'H-1017', description: 'one item was missing from my grocery order', action: 'partial_refund', note: 'refunded item value', csat: 4 },
  { ticket_id: 'H-1023', description: 'received wrong item instead of what i ordered', action: 'redelivery', note: 'correct item re-sent', csat: 5 },
  { ticket_id: 'H-1031', description: 'wrong item delivered, ordered atta got rice', action: 'redelivery', note: 'correct item re-sent', csat: 4 },
  { ticket_id: 'H-1040', description: 'eggs were broken inside the package', action: 'full_refund', note: 'full refund issued for damaged item', csat: 3 },
  { ticket_id: 'H-1041', description: 'eggs broken in package on delivery', action: 'partial_refund', note: 'partial refund for damaged item', csat: 4 },
  { ticket_id: 'H-1052', description: 'fruits delivered were rotten and spoiled', action: 'full_refund', note: 'full refund for spoiled produce', csat: 5 },
  { ticket_id: 'H-1063', description: 'delivery was very late by over an hour', action: 'coupon', note: 'goodwill coupon issued', csat: 4 },
  { ticket_id: 'H-1071', description: 'order delayed significantly past delivery slot', action: 'coupon', note: 'goodwill coupon issued', csat: 3 },
  { ticket_id: 'H-1082', description: 'packet of bread was crushed and squished', action: 'partial_refund', note: 'refunded item value', csat: 4 },
  { ticket_id: 'H-1090', description: 'delivery partner was rude and unprofessional', action: 'escalation', note: 'escalated to ops for review', csat: 2 },
  { ticket_id: 'H-1101', description: 'app charged extra amount than shown at checkout', action: 'refund_reissue', note: 'excess amount refunded', csat: 4 },
  { ticket_id: 'H-1112', description: 'received expired dairy product in order', action: 'full_refund', note: 'full refund for expired item', csat: 5 },
  { ticket_id: 'H-1120', description: 'vegetables were of very poor quality', action: 'partial_refund', note: 'refunded item value', csat: 3 },
  { ticket_id: 'H-1131', description: 'order never arrived despite showing delivered', action: 'full_refund', note: 'full refund for undelivered order', csat: 4 },
  { ticket_id: 'H-1140', description: 'received someone elses order entirely', action: 'redelivery', note: 'correct order re-sent', csat: 5 },
  { ticket_id: 'H-1152', description: 'ice cream arrived completely melted', action: 'full_refund', note: 'full refund for melted item', csat: 4 },
  { ticket_id: 'H-1160', description: 'juice bottle was leaking inside the bag', action: 'partial_refund', note: 'refunded item value', csat: 3 },
  { ticket_id: 'H-1171', description: 'apology only requested, no issue with items', action: 'apology_no_action', note: 'apology sent, no action needed', csat: 4 },
]

export const ORDERS = {
  'ORD-9919': { order_id: 'ORD-9919', status: 'delivered', value_inr: 420, items: 6 },
  'ORD-9901': { order_id: 'ORD-9901', status: 'cancelled', value_inr: 260, items: 4 },
  'ORD-9922': { order_id: 'ORD-9922', status: 'delivered', value_inr: 180, items: 3 },
  'ORD-9933': { order_id: 'ORD-9933', status: 'delivered', value_inr: 640, items: 9 },
  'ORD-9944': { order_id: 'ORD-9944', status: 'delivered', value_inr: 95, items: 2 },
  'ORD-9955': { order_id: 'ORD-9955', status: 'delivered', value_inr: 310, items: 5 },
  'ORD-9966': { order_id: 'ORD-9966', status: 'out_for_delivery', value_inr: 210, items: 3 },
  'ORD-9977': { order_id: 'ORD-9977', status: 'delivered', value_inr: 540, items: 7 },
  'ORD-9988': { order_id: 'ORD-9988', status: 'delivered', value_inr: 150, items: 2 },
  'ORD-9999': { order_id: 'ORD-9999', status: 'cancelled', value_inr: 380, items: 5 },
}

// Pool the live-simulation feed draws from — a mix of near-precedent
// complaints (should auto-resolve) and genuinely novel / conflicting /
// cancelled-order complaints (should route to a human), matching the four
// validation scenarios in the product spec.
export const INCOMING_TICKET_POOL = [
  { description: 'milk packet missing from my order', order_id: 'ORD-9919' },
  { description: 'a packet of milk is missing from my delivery', order_id: 'ORD-9922' },
  { description: 'wrong item delivered, i ordered atta but got rice', order_id: 'ORD-9933' },
  { description: 'received wrong item instead of what i ordered', order_id: 'ORD-9944' },
  { description: 'fruits delivered were rotten and spoiled', order_id: 'ORD-9955' },
  { description: 'delivery partner was rude and unprofessional', order_id: 'ORD-9966' },
  { description: 'the app charged me twice for one order', order_id: 'ORD-9977' }, // novel
  { description: 'eggs broken in package on arrival', order_id: 'ORD-9988' }, // precedents disagree
  { description: 'wrong brand of rice delivered', order_id: 'ORD-9901' }, // cancelled order
  { description: 'ice cream arrived completely melted', order_id: 'ORD-9919' },
  { description: 'received expired dairy product in order', order_id: 'ORD-9933' },
  { description: 'order delayed significantly past delivery slot', order_id: 'ORD-9944' },
  { description: 'my subscription renewal seems incorrectly billed this month', order_id: 'ORD-9955' }, // novel
  { description: 'juice bottle was leaking inside the bag', order_id: 'ORD-9966' },
  { description: 'received someone elses order entirely', order_id: 'ORD-9977' },
]
