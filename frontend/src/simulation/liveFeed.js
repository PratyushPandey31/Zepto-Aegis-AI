// Drives the "live" feel of the dashboard: on an interval, pulls the next
// ticket from the incoming pool, runs it through the exact same pipeline
// `POST /api/tickets/{id}/process` will run on the backend, and hands the
// resulting decision object to a subscriber (see store.js). This is the
// ONLY file that needs to be deleted/disabled once real tickets are arriving
// from a live backend feed or webhook — everything downstream already
// consumes the same decision object shape either way.

import { INCOMING_TICKET_POOL } from './seedData'
import { processTicket } from './pipeline'

let poolIndex = 0
let timer = null

function nextFromPool() {
  const base = INCOMING_TICKET_POOL[poolIndex % INCOMING_TICKET_POOL.length]
  poolIndex += 1
  return base
}

export function startLiveFeed(onTicket, intervalMs = 6000) {
  stopLiveFeed()
  timer = setInterval(() => {
    const { description, order_id } = nextFromPool()
    const decisionObject = processTicket({ description, order_id })
    onTicket(decisionObject)
  }, intervalMs)
  return () => stopLiveFeed()
}

export function stopLiveFeed() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

export function seedInitialTickets(count = 6) {
  const results = []
  for (let i = 0; i < count; i++) {
    const { description, order_id } = nextFromPool()
    results.push(processTicket({ description, order_id }))
  }
  return results
}
