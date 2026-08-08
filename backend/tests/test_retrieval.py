import pandas as pd
from backend.services.retrieval import TicketRetriever


def test_milk_ticket_retrieval():

    resolved = pd.read_csv(
        "backend/data/resolved_tickets.csv"
    )

    retriever = TicketRetriever(resolved)

    results = retriever.search(
        "milk packet missing from my order",
        top_k=3
    )

    assert len(results) == 3

    print("\nTop 3:")
    for result in results:
        print(result)