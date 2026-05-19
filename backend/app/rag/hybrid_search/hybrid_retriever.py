from rank_bm25 import BM25Okapi

from app.db.chroma import get_vectorstore


def hybrid_search(query: str, k: int = 4):

    vectorstore = get_vectorstore()

    # Vector Search
    vector_results = vectorstore.similarity_search(
        query,
        k=k
    )

    # Get all documents from Chroma
    all_docs = vectorstore.get()["documents"]

    tokenized_docs = [
        doc.split()
        for doc in all_docs
    ]

    bm25 = BM25Okapi(tokenized_docs)

    tokenized_query = query.split()

    bm25_scores = bm25.get_scores(tokenized_query)

    top_indices = sorted(
        range(len(bm25_scores)),
        key=lambda i: bm25_scores[i],
        reverse=True
    )[:k]

    bm25_results = [
        all_docs[i]
        for i in top_indices
    ]

    # Combine Results
    combined_results = []

    for doc in vector_results:
        combined_results.append(doc.page_content)

    combined_results.extend(bm25_results)

    # Remove duplicates
    unique_results = list(dict.fromkeys(combined_results))

    return unique_results[:k]