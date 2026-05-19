from langchain_community.vectorstores import Chroma

from app.rag.embeddings.embedding_model import embedding_model


CHROMA_DB_DIR = "chroma_db"


def get_vectorstore():

    vectorstore = Chroma(
        persist_directory=CHROMA_DB_DIR,
        embedding_function=embedding_model
    )

    return vectorstore