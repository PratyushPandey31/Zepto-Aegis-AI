from collections import Counter


def resolve_action(precedents):
    """
    Determine the majority historical action from retrieved precedents.

    Args:
        precedents: List of precedent dictionaries returned by TicketRetriever.

    Returns:
        Dictionary containing:
        - candidate_action
        - consensus
        - action_counts
    """

    if not precedents:
        return {
            "candidate_action": None,
            "consensus": 0.0,
            "action_counts": {}
        }

    actions = [
        precedent["action"]
        for precedent in precedents
        if precedent.get("action")
    ]

    if not actions:
        return {
            "candidate_action": None,
            "consensus": 0.0,
            "action_counts": {}
        }

    action_counts = Counter(actions)

    candidate_action, highest_count = action_counts.most_common(1)[0]

    consensus = highest_count / len(actions)

    return {
        "candidate_action": candidate_action,
        "consensus": consensus,
        "action_counts": dict(action_counts)
    }