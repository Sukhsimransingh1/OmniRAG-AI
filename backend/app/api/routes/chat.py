from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from pydantic import BaseModel

import asyncio

from app.rag.chains.rag_chain import get_conversation_chain
from app.rag.hybrid_search.hybrid_retriever import hybrid_search
from app.db.chroma import get_vectorstore


router = APIRouter(
    
    tags=["Chat"]
)


class ChatRequest(BaseModel):
    question: str


@router.post("/")
async def chat(request: ChatRequest):

    conversation_chain = get_conversation_chain()

    # Hybrid Search
    retrieved_chunks = hybrid_search(
        request.question
    )

    context = "\n\n".join(retrieved_chunks)

    vectorstore = get_vectorstore()

    docs = vectorstore.similarity_search(
        request.question,
        k=1
    )

    domain = "general"

    if docs:
        domain = docs[0].metadata.get(
            "domain",
            "general"
        )

    response = conversation_chain.invoke(
    {
        "question": f"""
        You are an intelligent AI assistant specialized in {domain} documents.

        Answer professionally, clearly, and concisely.

        Rules:
        - Keep responses moderate in length
        - Use short paragraphs
        - Avoid unnecessary explanation
        - Focus only on the most relevant information
        - If possible, answer in 4-8 lines
        - Use bullet points when useful
        - Do not repeat information

        Context:
        {context}

        Question:
        {request.question}
        """
    }
)

    answer = response["answer"]

    async def generate():

        for word in answer.split():

            yield word + " "

            await asyncio.sleep(0.03)

    return StreamingResponse(
        generate(),
        media_type="text/plain"
    )