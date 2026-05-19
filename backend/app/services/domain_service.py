def detect_domain(text: str) -> str:

    text = text.lower()

    domain_keywords = {
        "legal": [
            "agreement",
            "contract",
            "clause",
            "party",
            "tenant",
            "lease",
            "liability",
            "indemnify",
            "jurisdiction",
            "terms",
            "conditions",
            "obligations",
            "legal",
            "law",
            "court"
        ],

        "financial": [
            "revenue",
            "profit",
            "investment",
            "assets",
            "liabilities",
            "income",
            "finance",
            "balance sheet",
            "cash flow",
            "equity",
            "expenses",
            "shares"
        ],

        "medical": [
            "patient",
            "diagnosis",
            "treatment",
            "medicine",
            "clinical",
            "symptoms",
            "disease",
            "therapy",
            "hospital",
            "healthcare"
        ],

        "technical": [
            "algorithm",
            "database",
            "python",
            "api",
            "machine learning",
            "system",
            "software",
            "network",
            "backend",
            "frontend",
            "programming"
        ],

        "research": [
            "abstract",
            "methodology",
            "research",
            "experiment",
            "study",
            "results",
            "conclusion",
            "literature review",
            "hypothesis",
            "analysis"
        ]
    }

    scores = {}

    for domain, keywords in domain_keywords.items():

        score = 0

        for keyword in keywords:
            score += text.count(keyword)

        scores[domain] = score

    detected_domain = max(
        scores,
        key=scores.get
    )

    if scores[detected_domain] == 0:
        return "general"

    return detected_domain