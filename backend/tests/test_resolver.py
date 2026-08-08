from backend.services.resolver import resolve_action


def test_unanimous_action():

    precedents = [
        {"action": "redelivery"},
        {"action": "redelivery"},
        {"action": "redelivery"}
    ]

    result = resolve_action(precedents)

    assert result["candidate_action"] == "redelivery"
    assert result["consensus"] == 1.0


def test_majority_action():

    precedents = [
        {"action": "redelivery"},
        {"action": "redelivery"},
        {"action": "partial_refund"}
    ]

    result = resolve_action(precedents)

    assert result["candidate_action"] == "redelivery"
    assert result["consensus"] == 2 / 3


def test_conflicting_actions():

    precedents = [
        {"action": "redelivery"},
        {"action": "partial_refund"},
        {"action": "coupon"}
    ]

    result = resolve_action(precedents)

    assert result["consensus"] == 1 / 3
    assert len(result["action_counts"]) == 3


def test_empty_precedents():

    result = resolve_action([])

    assert result["candidate_action"] is None
    assert result["consensus"] == 0.0