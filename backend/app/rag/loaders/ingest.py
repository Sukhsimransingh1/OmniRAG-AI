from langchain_community.document_loaders import PyPDFLoader
from langchain_classic.text_splitter import RecursiveCharacterTextSplitter

from app.db.chroma import get_vectorstore


def ingest_document(file_path: str, filename: str):

    print("Loading PDF...")

    loader = PyPDFLoader(file_path)

    docs = loader.load()

    print("Splitting chunks...")

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
    )

    split_docs = splitter.split_documents(docs)

    for doc in split_docs:
        doc.metadata["source"] = filename

    print("Creating embeddings...")

    get_vectorstore.add_documents(split_docs)

    print("Embeddings stored successfully")