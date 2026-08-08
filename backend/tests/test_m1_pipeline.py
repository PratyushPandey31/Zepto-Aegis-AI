import pandas as pd

from backend.services.retrieval import TicketRetriever
from backend.services.resolver import resolve_action
from backend.services.confidence import calculate_confidence


def test_full_m1_pipeline():

    resolved = pd.read_csv(
        "backend/data/resolved_tickets.csv"
    )

    new_tickets = pd.read_csv(
        "backend/data/new_tickets.csv"
    )

    retriever = TicketRetriever(resolved)

    for _, ticket in new_tickets.iterrows():

        description = ticket["description"]

        # Step 1: Retrieve similar historical tickets
        precedents = retriever.search(
            description,
            top_k=3
        )

        assert len(precedents) == 3

        # Step 2: Determine historical action consensus
        resolution = resolve_action(precedents)

        # Step 3: Calculate confidence
        confidence = calculate_confidence(
            precedents[0]["similarity"],
            resolution["consensus"]
        )

        print("\n------------------------------")
        print("Ticket:", ticket["ticket_id"])
        print("Description:", description)

        print("\nTop precedent:")
        print(precedents[0])

        print("\nCandidate action:")
        print(resolution["candidate_action"])

        print("Consensus:", resolution["consensus"])

        print("Confidence:", confidence)

        # Basic sanity checks
        assert 0 <= confidence <= 1
        assert 0 <= resolution["consensus"] <= 1