# OmniRAG AI

<div align="center">

# 🤖 Turn Documents Into Intelligent Conversations

### A modern AI-powered research assistant built using Retrieval-Augmented Generation (RAG)

<br>

![Next JS](https://img.shields.io/badge/NEXT.JS-15-black?style=for-the-badge&logo=next.js)
![FastAPI](https://img.shields.io/badge/FASTAPI-0.115-009688?style=for-the-badge&logo=fastapi)
![LangChain](https://img.shields.io/badge/LANGCHAIN-RAG-76B900?style=for-the-badge)
![TailwindCSS](https://img.shields.io/badge/TAILWIND_CSS-UI-06B6D4?style=for-the-badge&logo=tailwindcss)
![ChromaDB](https://img.shields.io/badge/CHROMADB-VECTOR_DB-orange?style=for-the-badge)
![Python](https://img.shields.io/badge/PYTHON-3.12-blue?style=for-the-badge&logo=python)

</div>

---

# 🚀 Overview

OmniRAG AI is a production-grade AI-powered research assistant that transforms PDFs and documents into intelligent contextual conversations using Retrieval-Augmented Generation (RAG).

It combines:
- ⚡ FastAPI backend
- 🧠 LangChain orchestration
- 🔍 Hybrid semantic retrieval
- 📚 ChromaDB vector storage
- 🎨 Premium Next.js frontend
- 🤖 Llama 3 powered responses

to create a modern multi-document AI workspace.

---

# ✨ Key Features

- 📄 Multi-document upload
- 🤖 Conversational AI chat
- 🧠 Context-aware memory
- 🔍 Hybrid semantic search
- ⚡ Streaming AI responses
- 🗂️ ChromaDB vector database
- 🧹 Real document deletion
- 🎨 Modern premium UI/UX
- 📚 Domain-aware retrieval
- 🚀 Fast and scalable architecture

---

# 🏗️ Tech Stack

## Frontend
- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion

## Backend
- FastAPI
- LangChain
- ChromaDB
- Sentence Transformers
- Python 3.12

---

# 📂 Project Structure

```bash
OmniRAG-AI/
│
├── frontend/                     
│   ├── app/
│   │   ├── (auth)/
│   │   ├── dashboard/
│   │   ├── chat/
│   │   ├── upload/
│   │   ├── api/
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── chat/
│   │   ├── upload/
│   │   ├── sidebar/
│   │   ├── ui/
│   │   └── common/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/                
│   ├── store/                   
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── public/
│   └── middleware.ts
│
│
├── backend/                     
│   ├── app/
│   │   ├── api/                 
│   │   │   ├── routes/
│   │   │   │   ├── auth.py
│   │   │   │   ├── upload.py
│   │   │   │   ├── chat.py
│   │   │   │   └── health.py
│   │   │   │
│   │   │   └── dependencies.py
│   │   │
│   │   ├── core/                
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── constants.py
│   │   │
│   │   ├── db/
│   │   │   ├── chroma.py
│   │   │   └── session_store.py
│   │   │
│   │   ├── models/              
│   │   │   ├── chat.py
│   │   │   ├── user.py
│   │   │   └── document.py
│   │   │
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   ├── upload_service.py
│   │   │   ├── chat_service.py
│   │   │   └── domain_service.py
│   │   │
│   │   ├── rag/
│   │   │   ├── loaders/
│   │   │   ├── chunking/
│   │   │   ├── embeddings/
│   │   │   ├── retrievers/
│   │   │   ├── prompts/
│   │   │   ├── chains/
│   │   │   ├── memory/
│   │   │   └── hybrid_search/
│   │   │
│   │   ├── utils/
│   │   │   ├── logger.py
│   │   │   ├── helpers.py
│   │   │   └── file_parser.py
│   │   │
│   │   └── main.py
│   │
│   ├── requirements.txt
│   ├── .env
│   └── Dockerfile
│
│
├── docs/                        
│
├── screenshots/                 
│
├── .gitignore
├── README.md
└── docker-compose.yml
```
# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/OmniRAG-AI.git

cd OmniRAG-AI
```

---

# 🔥 Backend Setup

```bash
cd backend

python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Install dependencies

```bash
pip install -r requirements.txt
```

### Run backend server

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

# 🎨 Frontend Setup

```bash
cd frontend

npm install
```

### Run frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# 🧠 How OmniRAG AI Works

1. Upload PDFs/documents
2. Documents are chunked
3. Embeddings are generated
4. Stored inside ChromaDB
5. Hybrid retrieval finds context
6. Llama 3 generates accurate responses

---

# 📸 Screenshots

## Landing Page

![alt text](image.png)

---

## Workspace

![alt text](image-1.png)

---

# 🚀 Future Improvements

- 🔐 Authentication system
- 📚 Source citations
- 🎙️ Voice input
- 📂 Multi-file conversations

---

# 👨‍💻 Developer

## Sukhsimran Singh

Built with ❤️ using FastAPI, LangChain, ChromaDB, and Next.js.

---

# ⭐ Support

If you liked this project:

- ⭐ Star the repository
