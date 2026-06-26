# Analizator Dokumentów — Data Insight Dashboard

Krótki opis
------------

System do przesyłania i analizy plików tekstowych.
Składa się z backendu opartego na FastAPI (Python) oraz frontendowej aplikacji React (Vite).
Backend wyciąga tekst z plików PDF i DOCX oraz wyszukuje słowa.

Technologie
--------------------
- Backend: Python, FastAPI, pypdf, python-docx
- Frontend: React, Vite
- Opcjonalnie: Docker / docker-compose (pliki Dockerfile i docker-compose.yml znajdują się w repozytorium)


---------------------------------------------------

Szybki start — backend
--------------------

1. Przejdź do katalogu backend:
   cd backend
2. Utwórz i aktywuj virtualenv (PowerShell):
   python -m venv venv
   .\venv\Scripts\Activate
3. Zainstaluj zależności:
   pip install -r requirements.txt
4. Uruchom serwer deweloperski:
   uvicorn main:app --reload --host 0.0.0.0 --port 8000,
5. Sprawdzenie działania Backendu (FastAPI) http://localhost:8000



Szybki start — frontend
--------------------

1. Przejdź do katalogu frontend:
   cd frontend
2. Zainstaluj zależności:
   npm install
3. Uruchom aplikację deweloperską:
   npm run dev
4. Otwórz przeglądarkę pod adresem: http://localhost:3000

---------------------------------------------------



Uruchomienie z użyciem Dockera:
------------------------------
  - W projekcie znajdują się pliki Dockerfile w katalogach backend i frontend oraz docker-compose.yml w katalogu głównym.
  - Aby uruchomić aplikację za pomocą docker-compose:
    1.  Upewnij się, że masz zainstalowany Docker i docker-compose.
    2.  W katalogu głównym projektu uruchom:
        docker-compose up --build
    3.  Po zbudowaniu i uruchomieniu serwisów backend będzie dostępny pod http://localhost:8000, 
     frontend pod adresem wskazanym przez Vite (domyślnie http://localhost:5173).
  - Aby uruchomić serwisy w tle (detached):
    docker-compose up -d --build
  - Aby zatrzymać i usunąć kontenery:
    docker-compose down
  - W razie problemów sprawdź logi kontenerów poleceniem:
    docker-compose logs -f



---------------------------------------------------
Endpointy API

- GET / — zwraca { "status": "ok" }
- POST /analyze — przyjmuje plik (UploadFile) i opcjonalne pole formularza "skills" (ciąg rozdzielony przecinkami). 
  Zwraca listę znalezionych umiejętności i długość tekstu.

Pliki i struktura

- backend/main.py — główny kod API
- backend/requirements.txt — zależności Pythona
- frontend/ — aplikacja React (Vite)
- docker-compose.yml, backend/Dockerfile, frontend/Dockerfile — pliki do uruchomienia w Dockerze


