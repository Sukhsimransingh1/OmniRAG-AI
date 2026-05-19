from fastapi import APIRouter, UploadFile, File
from app.rag.loaders.ingest import ingest_document
import os

router = APIRouter()

UPLOAD_DIR = "uploaded_docs"

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/")
async def upload_document(
    file: UploadFile = File(...)
):

    try:

        file_path = os.path.join(
            UPLOAD_DIR,
            file.filename
        )

        with open(file_path, "wb") as f:
            f.write(await file.read())

        ingest_document(
            file_path,
            file.filename
        )

        return {
            "message": "Upload successful",
            "filename": file.filename,
        }

    except Exception as e:

        print("UPLOAD ERROR:", e)

        return {
            "error": str(e)
        }