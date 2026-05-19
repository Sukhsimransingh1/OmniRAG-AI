from langchain_classic.chains import ConversationalRetrievalChain

from app.db.chroma import get_vectorstore
from app.rag.chains.llm import llm
from app.rag.memory.chat_memory import memory


def get_conversation_chain():

    vectorstore = get_vectorstore()

    retriever = vectorstore.as_retriever(
        search_kwargs={"k": 4}
    )

    conversation_chain = ConversationalRetrievalChain.from_llm(
        llm=llm,
        retriever=retriever,
        memory=memory,
        return_source_documents=True
    )

    return conversation_chain