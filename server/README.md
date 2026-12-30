# VDRAT Academy — Backend Setup

Run the FastAPI + SQLite backend from the repository root using the existing Python virtual environment:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir "vdrat-academy/server" --host 127.0.0.1 --port 8010 --reload
```

Environment variables (optional):
- `VDRAT_ADMIN_EMAIL` (default: `admin@vdratacademy.edu`)
- `VDRAT_ADMIN_PASSWORD` (default: `VdratAdmin!2026`)
- `VDRAT_SECRET_KEY` (HMAC token signing key)
- `VDRAT_DB_PATH` (SQLite database path)
