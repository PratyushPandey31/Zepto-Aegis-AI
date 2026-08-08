// ============================================================================
// API LAYER — the ONLY file components are allowed to import backend calls
// from (per product-spec §3.8: "the frontend never calls the Retrieval
// Engine or the Guard directly, it only ever calls these endpoints").
//
// HOW TO SWITCH FROM SIMULATION TO THE REAL FASTAPI BACKEND:
//   1. Set VITE_API_MODE=live in a `.env` file (or flip MOCK_MODE below).
//   2. Nothing else changes. Every function below already returns the exact
//      Decision Object shape the real backend returns, so every component
//      that calls these functions keeps working unmodified.
//   3. Once switched, you can delete src/simulation/ entirely.
// ============================================================================

import axios from 'axios'
import {
  processTicket as simProcessTicket,
  approveTicket as simApproveTicket,
  overrideTicket as simOverrideTicket,
  getAuditLog as simGetAuditLog,
} from './simulation/pipeline'

const MOCK_MODE = import.meta.env.VITE_API_MODE !== 'live'
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const http = axios.create({ baseURL: BASE_URL, timeout: 10000 })

// In-memory store standing in for the backend's ticket table while in mock
// mode. Swapped out entirely once MOCK_MODE is false — the real backend owns
// this state instead.
const ticketStore = new Map()

function upsert(decisionObject) {
  ticketStore.set(decisionObject.ticket_id, decisionObject)
  return decisionObject
}

// ---------------------------------------------------------------------------
// GET /api/dashboard
// ---------------------------------------------------------------------------
export async function getDashboard() {
  if (MOCK_MODE) {
    const all = Array.from(ticketStore.values())
    const autoResolved = all.filter((t) => t.decision === 'auto_resolved').length
    const needsHuman = all.filter((t) => t.decision === 'needs_human').length
    return {
      total_tickets: all.length,
      auto_resolved: autoResolved,
      needs_human: needsHuman,
      auto_resolution_rate: all.length ? Math.round((autoResolved / all.length) * 1000) / 10 : 0,
    }
  }
  const { data } = await http.get('/dashboard')
  return data
}

// ---------------------------------------------------------------------------
// GET /api/tickets
// ---------------------------------------------------------------------------
export async function getTickets() {
  if (MOCK_MODE) {
    return Array.from(ticketStore.values()).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }
  const { data } = await http.get('/tickets')
  return data
}

// ---------------------------------------------------------------------------
// GET /api/tickets/{id}
// ---------------------------------------------------------------------------
export async function getTicket(ticketId) {
  if (MOCK_MODE) {
    return ticketStore.get(ticketId) || null
  }
  const { data } = await http.get(`/tickets/${ticketId}`)
  return data
}

// ---------------------------------------------------------------------------
// POST /api/tickets/{id}/process
// ---------------------------------------------------------------------------
export async function processTicket({ description, order_id, ticket_id }) {
  if (MOCK_MODE) {
    const decisionObject = simProcessTicket({ description, order_id, ticket_id })
    return upsert(decisionObject)
  }
  const { data } = await http.post(`/tickets/${ticket_id}/process`, { description, order_id })
  return data
}

// ---------------------------------------------------------------------------
// POST /api/tickets/{id}/approve
// ---------------------------------------------------------------------------
export async function approveTicket(ticketId) {
  if (MOCK_MODE) {
    const current = ticketStore.get(ticketId)
    if (!current) throw new Error('Ticket not found')
    const updated = simApproveTicket(current)
    return upsert(updated)
  }
  const { data } = await http.post(`/tickets/${ticketId}/approve`)
  return data
}

// ---------------------------------------------------------------------------
// POST /api/tickets/{id}/override
// ---------------------------------------------------------------------------
export async function overrideTicket(ticketId, newAction, newAmount) {
  if (MOCK_MODE) {
    const current = ticketStore.get(ticketId)
    if (!current) throw new Error('Ticket not found')
    const updated = simOverrideTicket(current, newAction, newAmount)
    return upsert(updated)
  }
  const { data } = await http.post(`/tickets/${ticketId}/override`, { action: newAction, amount: newAmount })
  return data
}

// ---------------------------------------------------------------------------
// GET /api/tickets/{id}/audit
// ---------------------------------------------------------------------------
export async function getAudit(ticketId) {
  if (MOCK_MODE) {
    return simGetAuditLog(ticketId)
  }
  const { data } = await http.get(`/tickets/${ticketId}/audit`)
  return data
}

export function isMockMode() {
  return MOCK_MODE
}
