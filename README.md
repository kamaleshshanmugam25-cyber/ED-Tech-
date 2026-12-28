# VDRAT Academy

**Learn Technology. Build Real Projects. Become Industry Ready.**

A modern, interactive educational technology website and full-stack platform built inside its own standalone directory (`vdrat-academy/`) so the existing DataMind AI application remains untouched.

## Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite, React Router, GSAP + ScrollTrigger, Framer Motion, Lenis Smooth Scroll, Lucide React
- **Backend:** FastAPI + SQLite (`server/main.py`) with PBKDF2 password hashing and HMAC-SHA256 bearer token authentication

## Running Locally

### 1. Start the Backend API (Port 8010)
From the workspace root (`DataMind AI`):
```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir "vdrat-academy/server" --host 127.0.0.1 --port 8010 --reload
```

### 2. Start the Frontend Dev Server (Port 5173)
```powershell
Set-Location "vdrat-academy"
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api` requests automatically to `http://127.0.0.1:8010`.

## Routes

- `/` — Main editorial landing experience (Splash, Hero, About, Stats, Courses, Pinned Internships, Horizontal Project Showcase, Learning Experience, Verified Testimonials, Career Readiness, Why Choose Us, FAQ, Contact, Footer)
- `/courses` — Filterable program catalogue
- `/courses/:slug` — Detailed curriculum roadmap & enquiry navigation
- `/feedback` — Student feedback submission form (private by default)
- `/admin` — Authenticated administrator dashboard (feedback review/search/filter/publish/CSV export, enquiries, internship applications, editable course durations & academy statistics)

## Default Local Admin Credentials

Configurable via `VDRAT_ADMIN_EMAIL` and `VDRAT_ADMIN_PASSWORD` environment variables:
- Email: `admin@vdratacademy.edu`
- Password: `VdratAdmin!2026`

## Honesty & Data Integrity

No fabricated student names, fake reviews, invented ratings, fake placement metrics, or fake hiring company logos are included. Statistics marked `Editable` and testimonials await real academy records managed through `/admin`.
