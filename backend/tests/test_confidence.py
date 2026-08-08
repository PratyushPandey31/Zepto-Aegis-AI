from backend.services.confidence import calculate_confidence


def test_high_confidence():

    result = calculate_confidence(
        similarity=0.94,
        consensus=1.0
    )

    assert round(result, 4) == 0.964


def test_zero_confidence():

    result = calculate_confidence(
        similarity=0.0,
        consensus=0.0
    )

    assert result == 0.0


def test_max_confidence():

    result = calculate_confidence(
        similarity=1.0,
        consensus=1.0
    )

    assert result == 1.0


def test_mixed_confidence():

    result = calculate_confidence(
        similarity=0.90,
        consensus=2 / 3
    )

    expected = (0.6 * 0.90) + (0.4 * (2 / 3))

    assert abs(result - expected) < 1e-9