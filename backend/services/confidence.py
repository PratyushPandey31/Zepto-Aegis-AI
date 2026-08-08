def calculate_confidence(similarity: float, consensus: float) -> float:
    """
    Calculate overall confidence using:
    
    confidence = 0.6 * similarity + 0.4 * consensus

    Both similarity and consensus are expected
    to be between 0 and 1.
    """

    confidence = (0.6 * similarity) + (0.4 * consensus)

    return confidence