// Mirrors backend/services/resolver.py + confidence.py.
// Pure calculation over the precedents it's handed — no side effects, no
// knowledge of the specific order. Does NOT decide auto vs human; that's the Guard.

export function majorityAction(precedents) {
  const counts = {}
  precedents.forEach((p) => (counts[p.action] = (counts[p.action] || 0) + 1))
  let best = null
  let bestCount = -1
  // Stable order: iterate precedents in given order so the first-seen action
  // wins ties, matching a deterministic majority vote.
  precedents.forEach((p) => {
    if (counts[p.action] > bestCount) {
      bestCount = counts[p.action]
      best = p.action
    }
  })
  return { action: best, count: bestCount }
}

export function calculateConsensus(precedents) {
  if (precedents.length === 0) return 0
  const { count } = majorityAction(precedents)
  return Math.round((count / precedents.length) * 1000) / 1000
}

export function calculateConfidence(similarity, consensus) {
  return Math.round((0.6 * similarity + 0.4 * consensus) * 1000) / 1000
}

export function decide(precedents) {
  const topSimilarity = precedents[0]?.similarity ?? 0
  const { action } = majorityAction(precedents)
  const actionConsensus = calculateConsensus(precedents)
  const confidence = calculateConfidence(topSimilarity, actionConsensus)
  return {
    candidate_action: action,
    top_similarity: topSimilarity,
    action_consensus: actionConsensus,
    confidence,
  }
}
