import pymupdf
from fastapi import UploadFile, HTTPException


async def extract_text_from_pdf(file: UploadFile) -> str:
    # Read the uploaded PDF
    pdf_bytes = await file.read()

    try:
        # Open the PDF from memory
        pdf_document = pymupdf.open(
            stream=pdf_bytes,
            filetype="pdf"
        )

        # Extract text from every page
        extracted_text = ""

        for page in pdf_document:
            extracted_text += page.get_text() + "\n"

        pdf_document.close()

        # Check whether text was extracted
        if not extracted_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in the PDF."
            )

        return extracted_text.strip()

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded PDF."
        )