import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class TicketRetriever:
    """
    Finds the most similar historical resolved tickets
    for a new support ticket using TF-IDF + cosine similarity.
    """

    def __init__(self, resolved_tickets: pd.DataFrame):
        self.resolved_tickets = resolved_tickets.reset_index(drop=True)

        self.vectorizer = TfidfVectorizer(
            lowercase=True,
            stop_words="english"
        )

        self.ticket_vectors = self.vectorizer.fit_transform(
            self.resolved_tickets["description"].fillna("")
        )

    def search(self, query: str, top_k: int = 3):
        """
        Search historical tickets similar to the given query.

        Returns:
            List of top-k historical tickets with similarity scores.
        """

        if not query or not query.strip():
            return []

        query_vector = self.vectorizer.transform([query])

        similarities = cosine_similarity(
            query_vector,
            self.ticket_vectors
        )[0]

        # Sort highest similarity → lowest similarity
        top_indices = similarities.argsort()[::-1][:top_k]

        results = []

        for index in top_indices:
            ticket = self.resolved_tickets.iloc[index]

            results.append({
                "ticket_id": ticket["ticket_id"],
                "description": ticket["description"],
                "action": ticket["resolution_action"],
                "resolution_note": ticket["resolution_note"],
                "similarity": float(similarities[index])
            })

        return results