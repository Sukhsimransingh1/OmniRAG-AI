from fastapi import APIRouter

from app.db.chroma import get_vectorstore

router = APIRouter(
    prefix="/delete-document",
    tags=["Delete"]
)


@router.delete("/{filename}")
async def delete_document(
    filename: str
):

    try:

        vectorstore = get_vectorstore()

        collection = vectorstore._collection

        results = collection.get(
            where={
                "source": filename
            }
        )

        ids = results.get(
            "ids",
            []
        )

        if ids:

            collection.delete(
                ids=ids
            )

        return {
            "message": f"{filename} deleted",
            "deleted_chunks": len(ids)
        }

    except Exception as e:

        return {
            "error": str(e)
        }