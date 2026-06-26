# print("Backend działa")

from fastapi import (
    FastAPI,
    File,
    UploadFile,
    Form,
    HTTPException,
)  # Importujemy FastAPI do tworzenia aplikacji, File i UploadFile do obsługi przesyłania plików
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader  # Biblioteka do odczytywania plików PDF
from docx import Document  # Biblioteka do odczytywania plików .docx
from io import (
    BytesIO,
)  # Moduł do obsługi strumieni bajtów, który pozwala nam czytać zawartość pliku PDF bez konieczności zapisywania go na dysku

app = FastAPI()  # Tworzymy instancję FastAPI, która będzie obsługiwać nasze endpointy

# CORS (ważne dla Reacta)
app.add_middleware(  # Dodajemy middleware CORS, aby umożliwić komunikację między frontendem a backendem z różnych domen
    CORSMiddleware,
    allow_origins=[
        "*"
    ],  # Pozwala na dostęp z dowolnej domeny (w produkcji warto ograniczyć do konkretnych domen)
    allow_credentials=True,  # Pozwala na przesyłanie ciasteczek i innych danych uwierzytelniających
    allow_methods=[
        "*"
    ],  # Pozwala na wszystkie metody HTTP (GET, POST, PUT, DELETE itp.)
    allow_headers=[
        "*"
    ],  # Pozwala na wszystkie nagłówki (np. Content-Type, Authorization itp.)
)


SKILLS = [
    "python",
    "fastapi",
    "react",
    "docker",
    "postgresql",
    "sql",
    "javascript",
    "typescript",
    "aws",
    "git",
]  # Lista przykłądowych słów, które chcemy wyszukać w dokumencie


@app.get("/")
def root():
    return {"status": "ok"}  # Prosty endpoint GET, który zwraca status "ok".


@app.post("/analyze")
async def analyze_cv(
    file: UploadFile = File(...),
    skills: str | None = Form(None),
):
    """Endpoint POST, który przyjmuje plik PDF lub DOCX i opcjonalnie listę umiejętności od użytkownika."""

    # Odczyt pliku
    content = await file.read()

    filename = (file.filename or "").lower()

    text = ""
    if filename.endswith(".pdf"):
        pdf = PdfReader(BytesIO(content))
        for page in pdf.pages:
            text += page.extract_text() or ""
    elif filename.endswith(".docx"):
        # Odczyt .docx z pamięci
        doc = Document(BytesIO(content))
        for para in doc.paragraphs:
            text += para.text + "\n"
    else:
        # Jeśli nieobsługiwany format, zwróć błąd 400 z informacją
        raise HTTPException(
            status_code=400, detail="Unsupported file type. Use .pdf or .docx"
        )

    text_lower = text.lower()

    # Jeśli użytkownik przesłał listę umiejętności (np. jako ciąg rozdzielony przecinkami), użyj jej
    if skills:
        # Przyjmujemy format: "python, fastapi, react" lub JSON-like nieobsługiwany — proste split
        provided = [s.strip().lower() for s in skills.split(",") if s.strip()]
        search_skills = provided
    else:
        search_skills = SKILLS

    found_skills = [skill for skill in search_skills if skill in text_lower]

    return {"filename": file.filename, "skills": found_skills, "text_length": len(text)}
