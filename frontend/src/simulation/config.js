// Mirrors backend/config.py thresholds from the build execution report (Phase 0 / Phase 4).
// When the real backend is live, these values live server-side — this copy
// only exists so the client-side simulation reasons the same way the backend will.
export const THRESHOLDS = {
  similarity: 0.35, // tuned for a ~20-row demo corpus + simple TF-IDF, not the real dataset
  confidence: 0.55,
  consensus: 0.66,
}

export const REFUND_ACTIONS = new Set(['full_refund', 'partial_refund', 'refund_reissue'])
