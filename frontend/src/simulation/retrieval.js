// Mirrors backend/services/retrieval.py: TF-IDF vectorization + cosine similarity,
// built once over the resolved-ticket corpus, top-3 returned with deterministic
// tie-breaking on csat. Pure function, knows nothing about orders or actions —
// same isolation the product spec calls for, so swapping this for the real
// scikit-learn implementation later touches nothing else.

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

function buildVocabulary(docs) {
  const vocab = new Set()
  docs.forEach((tokens) => tokens.forEach((t) => vocab.add(t)))
  return Array.from(vocab)
}

function termFreq(tokens) {
  const tf = {}
  tokens.forEach((t) => (tf[t] = (tf[t] || 0) + 1))
  const max = Math.max(1, ...Object.values(tf))
  Object.keys(tf).forEach((k) => (tf[k] = tf[k] / max))
  return tf
}

function buildIdf(tokenizedDocs, vocab) {
  const idf = {}
  const N = tokenizedDocs.length
  vocab.forEach((term) => {
    const df = tokenizedDocs.filter((doc) => doc.includes(term)).length
    idf[term] = Math.log((1 + N) / (1 + df)) + 1
  })
  return idf
}

function vectorize(tf, idf, vocab) {
  return vocab.map((term) => (tf[term] || 0) * (idf[term] || 0))
}

function cosine(a, b) {
  let dot = 0, na = 0, nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  if (na === 0 || nb === 0) return 0
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

export function buildRetriever(resolvedTickets) {
  const tokenizedDocs = resolvedTickets.map((t) => tokenize(t.description))
  const vocab = buildVocabulary(tokenizedDocs)
  const idf = buildIdf(tokenizedDocs, vocab)
  const docVectors = tokenizedDocs.map((tokens) => vectorize(termFreq(tokens), idf, vocab))

  return function retrieve(description, topK = 3) {
    const queryVec = vectorize(termFreq(tokenize(description)), idf, vocab)
    const scored = resolvedTickets.map((ticket, i) => ({
      ticket_id: ticket.ticket_id,
      similarity: Math.round(cosine(queryVec, docVectors[i]) * 1000) / 1000,
      action: ticket.action,
      note: ticket.note,
      csat: ticket.csat,
    }))
    // Deterministic tie-break: similarity desc, then csat desc, then ticket_id asc
    scored.sort((a, b) => b.similarity - a.similarity || b.csat - a.csat || a.ticket_id.localeCompare(b.ticket_id))
    return scored.slice(0, topK)
  }
}
