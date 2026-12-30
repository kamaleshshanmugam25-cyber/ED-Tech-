"""VDRAT Academy Backend API — FastAPI + SQLite.

Provides:
- Public course catalogue, editable academy stats, and published testimonials
- Validated student feedback, contact enquiries, and internship applications
- HMAC-SHA256 authenticated Admin API (feedback review/search/filter/CSV export,
  course duration editing, stats editing, enquiry/internship management)
- Strictly protects student PII (emails, phones, internal notes) behind admin auth.
"""

from __future__ import annotations

import base64
import csv
import hashlib
import hmac
import io
import json
import os
import secrets
import sqlite3
import time
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal, Optional

from fastapi import Depends, FastAPI, Header, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("VDRAT_DB_PATH", str(BASE_DIR / "vdrat.db")))
SECRET_KEY = os.getenv("VDRAT_SECRET_KEY", "vdrat-academy-dev-secret-change-in-prod-9f2c7b")
ADMIN_EMAIL = os.getenv("VDRAT_ADMIN_EMAIL", "admin@vdratacademy.edu").strip().lower()
ADMIN_PASSWORD = os.getenv("VDRAT_ADMIN_PASSWORD", "VdratAdmin!2026")
TOKEN_TTL_SECONDS = 60 * 60 * 24  # 24 hours


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def hash_password(password: str, salt: Optional[str] = None) -> str:
    salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000)
    return f"{salt}${dk.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        salt, expected_hex = stored.split("$", 1)
    except ValueError:
        return False
    candidate = hash_password(password, salt)
    return hmac.compare_digest(candidate, stored)


def sign_token(payload: dict) -> str:
    body = dict(payload)
    body["exp"] = int(time.time()) + TOKEN_TTL_SECONDS
    raw = base64.urlsafe_b64encode(json.dumps(body, separators=(",", ":")).encode("utf-8")).decode("utf-8").rstrip("=")
    sig = hmac.new(SECRET_KEY.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).digest()
    sig_b64 = base64.urlsafe_b64encode(sig).decode("utf-8").rstrip("=")
    return f"{raw}.{sig_b64}"


def verify_token(token: str) -> dict:
    parts = token.split(".")
    if len(parts) != 2:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token format")
    raw, sig_b64 = parts
    expected_sig = hmac.new(SECRET_KEY.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).digest()
    expected_b64 = base64.urlsafe_b64encode(expected_sig).decode("utf-8").rstrip("=")
    if not hmac.compare_digest(sig_b64, expected_b64):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token signature")
    padded = raw + "=" * (-len(raw) % 4)
    try:
        payload = json.loads(base64.urlsafe_b64decode(padded.encode("utf-8")).decode("utf-8"))
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Corrupt token payload") from exc
    if int(payload.get("exp", 0)) < int(time.time()):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session expired. Please sign in again.")
    return payload


@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


SEED_COURSES = [
    ("python-programming", "Python Programming", "Foundation", "8 Weeks", "Beginner to Intermediate", 1),
    ("artificial-intelligence", "Artificial Intelligence", "Core AI", "12 Weeks", "Intermediate", 1),
    ("machine-learning", "Machine Learning", "Core AI", "12 Weeks", "Intermediate", 1),
    ("deep-learning", "Deep Learning", "Advanced AI", "10 Weeks", "Intermediate to Advanced", 0),
    ("full-stack-web-development", "Full-Stack Web Development", "Engineering", "16 Weeks", "Beginner to Advanced", 1),
    ("data-science", "Data Science", "Analytics", "12 Weeks", "Beginner to Intermediate", 1),
    ("frontend-development", "Frontend Development", "Engineering", "10 Weeks", "Beginner to Intermediate", 0),
    ("backend-development", "Backend Development", "Engineering", "10 Weeks", "Intermediate", 0),
]

SEED_STATS = [
<<<<<<< HEAD
    ("students_trained", "Students Trained", 1000, "+", 0, "Learners mentored across cohorts"),
    ("projects_completed", "Projects Completed", 30, "+", 0, "Hands-on technical builds delivered"),
    ("internship_participants", "Internship Participants", 1500, "+", 0, "Learners across internship tracks"),
=======
    ("students_trained", "Students Trained", 0, "+", 1, "Update with official enrolment records via Admin"),
    ("projects_completed", "Projects Completed", 0, "+", 1, "Update with verified project count via Admin"),
    ("internship_participants", "Internship Participants", 0, "+", 1, "Update with verified cohort records via Admin"),
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    ("courses_offered", "Core Programs", 8, "", 0, "Active technical curriculum tracks"),
]


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                name TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS courses (
                slug TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                category TEXT NOT NULL,
                duration TEXT NOT NULL,
                level TEXT NOT NULL,
                is_featured INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS stats (
                key TEXT PRIMARY KEY,
                label TEXT NOT NULL,
                value INTEGER NOT NULL DEFAULT 0,
                suffix TEXT NOT NULL DEFAULT '',
                is_placeholder INTEGER NOT NULL DEFAULT 1,
                note TEXT NOT NULL DEFAULT '',
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS feedback (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_name TEXT NOT NULL,
                email TEXT NOT NULL,
                internship_domain TEXT NOT NULL,
                trainer_name TEXT NOT NULL,
                overall_rating INTEGER NOT NULL CHECK(overall_rating BETWEEN 1 AND 5),
                learning_experience TEXT NOT NULL,
                trainer_support TEXT NOT NULL,
                project_experience TEXT NOT NULL,
                suggestions TEXT NOT NULL DEFAULT '',
                would_recommend TEXT NOT NULL CHECK(would_recommend IN ('yes', 'no', 'maybe')),
                reviewed INTEGER NOT NULL DEFAULT 0,
                published INTEGER NOT NULL DEFAULT 0,
                admin_notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS enquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                program TEXT NOT NULL,
                message TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'new',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS internship_applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                domain TEXT NOT NULL,
                education TEXT NOT NULL,
                portfolio_url TEXT NOT NULL DEFAULT '',
                motivation TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'submitted',
                created_at TEXT NOT NULL
            );
            """
        )

        now = utc_now()
        existing_admin = conn.execute("SELECT id FROM admins WHERE email = ?", (ADMIN_EMAIL,)).fetchone()
        if not existing_admin:
            conn.execute(
                "INSERT INTO admins (email, password_hash, name, created_at) VALUES (?, ?, ?, ?)",
                (ADMIN_EMAIL, hash_password(ADMIN_PASSWORD), "Academy Administrator", now),
            )

        for slug, title, category, duration, level, featured in SEED_COURSES:
            conn.execute(
                """
                INSERT OR IGNORE INTO courses (slug, title, category, duration, level, is_featured, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (slug, title, category, duration, level, featured, now),
            )

        for key, label, value, suffix, is_placeholder, note in SEED_STATS:
            conn.execute(
                """
                INSERT OR IGNORE INTO stats (key, label, value, suffix, is_placeholder, note, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (key, label, value, suffix, is_placeholder, note, now),
            )


app = FastAPI(title="VDRAT Academy API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()


def require_admin(authorization: Optional[str] = Header(default=None)) -> dict:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    token = authorization.split(" ", 1)[1].strip()
    return verify_token(token)


# ---------- Schemas ----------


class LoginRequest(BaseModel):
    email: str = Field(..., min_length=3, max_length=160)
    password: str = Field(..., min_length=4, max_length=160)


class FeedbackCreate(BaseModel):
    student_name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    internship_domain: str = Field(..., min_length=2, max_length=100)
    trainer_name: str = Field(..., min_length=2, max_length=120)
    overall_rating: int = Field(..., ge=1, le=5)
    learning_experience: str = Field(..., min_length=10, max_length=2000)
    trainer_support: str = Field(..., min_length=4, max_length=1000)
    project_experience: str = Field(..., min_length=4, max_length=1000)
    suggestions: str = Field(default="", max_length=1500)
    would_recommend: Literal["yes", "no", "maybe"]


class FeedbackUpdate(BaseModel):
    reviewed: Optional[bool] = None
    published: Optional[bool] = None
    admin_notes: Optional[str] = Field(default=None, max_length=1000)


class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    phone: str = Field(..., min_length=7, max_length=30)
    program: str = Field(..., min_length=2, max_length=120)
    message: str = Field(..., min_length=10, max_length=2000)


class EnquiryStatusUpdate(BaseModel):
    status: Literal["new", "contacted", "enrolled", "closed"]


class InternshipApply(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    phone: str = Field(..., min_length=7, max_length=30)
    domain: str = Field(..., min_length=2, max_length=100)
    education: str = Field(..., min_length=2, max_length=180)
    portfolio_url: str = Field(default="", max_length=300)
    motivation: str = Field(..., min_length=10, max_length=2000)


class InternshipStatusUpdate(BaseModel):
    status: Literal["submitted", "shortlisted", "accepted", "completed", "archived"]


class CourseUpdate(BaseModel):
    duration: Optional[str] = Field(default=None, min_length=2, max_length=60)
    level: Optional[str] = Field(default=None, min_length=2, max_length=60)
    is_featured: Optional[bool] = None


class StatUpdate(BaseModel):
    label: Optional[str] = Field(default=None, min_length=2, max_length=80)
    value: Optional[int] = Field(default=None, ge=0, le=10_000_000)
    suffix: Optional[str] = Field(default=None, max_length=10)
    is_placeholder: Optional[bool] = None
    note: Optional[str] = Field(default=None, max_length=200)


# ---------- Public Endpoints ----------


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "vdrat-academy-api"}


@app.get("/api/courses")
def list_courses():
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM courses ORDER BY is_featured DESC, title ASC").fetchall()
        return [
            {
                "slug": r["slug"],
                "title": r["title"],
                "category": r["category"],
                "duration": r["duration"],
                "level": r["level"],
                "is_featured": bool(r["is_featured"]),
                "updated_at": r["updated_at"],
            }
            for r in rows
        ]


@app.get("/api/stats")
def list_stats():
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM stats").fetchall()
        return [
            {
                "key": r["key"],
                "label": r["label"],
                "value": r["value"],
                "suffix": r["suffix"],
                "is_placeholder": bool(r["is_placeholder"]),
                "note": r["note"],
                "updated_at": r["updated_at"],
            }
            for r in rows
        ]


@app.get("/api/testimonials/public")
def public_testimonials():
    """Only returns explicitly approved & published feedback — never exposes email or private fields."""
    with get_db() as conn:
        rows = conn.execute(
            """
            SELECT id, student_name, internship_domain, overall_rating, learning_experience, project_experience, created_at
            FROM feedback
            WHERE published = 1
            ORDER BY id DESC
            LIMIT 24
            """
        ).fetchall()
        return [dict(r) for r in rows]


@app.post("/api/feedback", status_code=status.HTTP_201_CREATED)
def submit_feedback(payload: FeedbackCreate):
    if "@" not in payload.email or "." not in payload.email.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Please enter a valid email address.")
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO feedback (
                student_name, email, internship_domain, trainer_name, overall_rating,
                learning_experience, trainer_support, project_experience, suggestions,
                would_recommend, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.student_name.strip(),
                payload.email.strip().lower(),
                payload.internship_domain.strip(),
                payload.trainer_name.strip(),
                payload.overall_rating,
                payload.learning_experience.strip(),
                payload.trainer_support.strip(),
                payload.project_experience.strip(),
                payload.suggestions.strip(),
                payload.would_recommend,
                utc_now(),
            ),
        )
        return {"id": cur.lastrowid, "message": "Thank you for sharing your honest feedback with VDRAT Academy."}


@app.post("/api/enquiries", status_code=status.HTTP_201_CREATED)
def submit_enquiry(payload: EnquiryCreate):
    if "@" not in payload.email or "." not in payload.email.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Please enter a valid email address.")
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO enquiries (name, email, phone, program, message, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                payload.name.strip(),
                payload.email.strip().lower(),
                payload.phone.strip(),
                payload.program.strip(),
                payload.message.strip(),
                utc_now(),
            ),
        )
        return {"id": cur.lastrowid, "message": "Enquiry received. Our admissions team will reach out shortly."}


@app.post("/api/internships/apply", status_code=status.HTTP_201_CREATED)
def apply_internship(payload: InternshipApply):
    if "@" not in payload.email or "." not in payload.email.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Please enter a valid email address.")
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO internship_applications (
                name, email, phone, domain, education, portfolio_url, motivation, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.name.strip(),
                payload.email.strip().lower(),
                payload.phone.strip(),
                payload.domain.strip(),
                payload.education.strip(),
                payload.portfolio_url.strip(),
                payload.motivation.strip(),
                utc_now(),
            ),
        )
        return {"id": cur.lastrowid, "message": "Internship application submitted successfully."}


# ---------- Auth ----------


@app.post("/api/auth/login")
def admin_login(payload: LoginRequest):
    email = payload.email.strip().lower()
    with get_db() as conn:
        row = conn.execute("SELECT * FROM admins WHERE email = ?", (email,)).fetchone()
        if not row or not verify_password(payload.password, row["password_hash"]):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
        token = sign_token({"sub": row["email"], "name": row["name"], "role": "admin"})
        return {"access_token": token, "token_type": "bearer", "admin": {"email": row["email"], "name": row["name"]}}


@app.get("/api/auth/me")
def auth_me(admin: dict = Depends(require_admin)):
    return {"email": admin["sub"], "name": admin["name"], "role": admin["role"]}


# ---------- Protected Admin Endpoints ----------


@app.get("/api/admin/overview")
def admin_overview(_admin: dict = Depends(require_admin)):
    with get_db() as conn:
        fb_stats = conn.execute(
            """
            SELECT
                COUNT(*) AS total,
                COALESCE(ROUND(AVG(overall_rating), 2), 0) AS avg_rating,
                SUM(CASE WHEN reviewed = 1 THEN 1 ELSE 0 END) AS reviewed_count,
                SUM(CASE WHEN published = 1 THEN 1 ELSE 0 END) AS published_count
            FROM feedback
            """
        ).fetchone()
        enq_total = conn.execute("SELECT COUNT(*) AS c FROM enquiries").fetchone()["c"]
        int_total = conn.execute("SELECT COUNT(*) AS c FROM internship_applications").fetchone()["c"]
        return {
            "feedback_total": fb_stats["total"] or 0,
            "avg_rating": fb_stats["avg_rating"] or 0,
            "reviewed_count": fb_stats["reviewed_count"] or 0,
            "published_count": fb_stats["published_count"] or 0,
            "enquiries_total": enq_total,
            "internships_total": int_total,
        }


@app.get("/api/admin/feedback")
def admin_list_feedback(
    search: str = Query(default=""),
    domain: str = Query(default=""),
    reviewed: Optional[str] = Query(default=None),
    _admin: dict = Depends(require_admin),
):
    clauses = []
    params: list = []
    if search.strip():
        like = f"%{search.strip()}%"
        clauses.append("(student_name LIKE ? OR email LIKE ? OR trainer_name LIKE ?)")
        params.extend([like, like, like])
    if domain.strip():
        clauses.append("internship_domain = ?")
        params.append(domain.strip())
    if reviewed in ("true", "false"):
        clauses.append("reviewed = ?")
        params.append(1 if reviewed == "true" else 0)
    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    with get_db() as conn:
        rows = conn.execute(f"SELECT * FROM feedback {where} ORDER BY id DESC", params).fetchall()
        return [
            {
                **dict(r),
                "reviewed": bool(r["reviewed"]),
                "published": bool(r["published"]),
            }
            for r in rows
        ]


@app.patch("/api/admin/feedback/{feedback_id}")
def admin_update_feedback(feedback_id: int, payload: FeedbackUpdate, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        existing = conn.execute("SELECT * FROM feedback WHERE id = ?", (feedback_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Feedback record not found")
        reviewed = int(payload.reviewed) if payload.reviewed is not None else existing["reviewed"]
        published = int(payload.published) if payload.published is not None else existing["published"]
        notes = payload.admin_notes if payload.admin_notes is not None else existing["admin_notes"]
        conn.execute(
            "UPDATE feedback SET reviewed = ?, published = ?, admin_notes = ? WHERE id = ?",
            (reviewed, published, notes, feedback_id),
        )
        updated = conn.execute("SELECT * FROM feedback WHERE id = ?", (feedback_id,)).fetchone()
        return {**dict(updated), "reviewed": bool(updated["reviewed"]), "published": bool(updated["published"])}


@app.delete("/api/admin/feedback/{feedback_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_feedback(feedback_id: int, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        conn.execute("DELETE FROM feedback WHERE id = ?", (feedback_id,))
    return None


@app.get("/api/admin/feedback/export")
def admin_export_feedback(_admin: dict = Depends(require_admin)):
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM feedback ORDER BY id DESC").fetchall()
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(
        [
            "ID",
            "Student Name",
            "Email",
            "Internship Domain",
            "Trainer Name",
            "Overall Rating",
            "Learning Experience",
            "Trainer Support",
            "Project Experience",
            "Suggestions",
            "Would Recommend",
            "Reviewed",
            "Published",
            "Admin Notes",
            "Submitted At",
        ]
    )
    for r in rows:
        writer.writerow(
            [
                r["id"],
                r["student_name"],
                r["email"],
                r["internship_domain"],
                r["trainer_name"],
                r["overall_rating"],
                r["learning_experience"],
                r["trainer_support"],
                r["project_experience"],
                r["suggestions"],
                r["would_recommend"],
                "Yes" if r["reviewed"] else "No",
                "Yes" if r["published"] else "No",
                r["admin_notes"],
                r["created_at"],
            ]
        )
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="vdrat-student-feedback.csv"'},
    )


@app.get("/api/admin/enquiries")
def admin_list_enquiries(_admin: dict = Depends(require_admin)):
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM enquiries ORDER BY id DESC").fetchall()
        return [dict(r) for r in rows]


@app.patch("/api/admin/enquiries/{enquiry_id}")
def admin_update_enquiry(enquiry_id: int, payload: EnquiryStatusUpdate, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        conn.execute("UPDATE enquiries SET status = ? WHERE id = ?", (payload.status, enquiry_id))
        row = conn.execute("SELECT * FROM enquiries WHERE id = ?", (enquiry_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Enquiry not found")
        return dict(row)


@app.get("/api/admin/internships")
def admin_list_internships(_admin: dict = Depends(require_admin)):
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM internship_applications ORDER BY id DESC").fetchall()
        return [dict(r) for r in rows]


@app.patch("/api/admin/internships/{app_id}")
def admin_update_internship(app_id: int, payload: InternshipStatusUpdate, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        conn.execute("UPDATE internship_applications SET status = ? WHERE id = ?", (payload.status, app_id))
        row = conn.execute("SELECT * FROM internship_applications WHERE id = ?", (app_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Application not found")
        return dict(row)


@app.patch("/api/admin/courses/{slug}")
def admin_update_course(slug: str, payload: CourseUpdate, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM courses WHERE slug = ?", (slug,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Course not found")
        duration = payload.duration.strip() if payload.duration is not None else row["duration"]
        level = payload.level.strip() if payload.level is not None else row["level"]
        featured = int(payload.is_featured) if payload.is_featured is not None else row["is_featured"]
        conn.execute(
            "UPDATE courses SET duration = ?, level = ?, is_featured = ?, updated_at = ? WHERE slug = ?",
            (duration, level, featured, utc_now(), slug),
        )
        updated = conn.execute("SELECT * FROM courses WHERE slug = ?", (slug,)).fetchone()
        return {**dict(updated), "is_featured": bool(updated["is_featured"])}


@app.patch("/api/admin/stats/{key}")
def admin_update_stat(key: str, payload: StatUpdate, _admin: dict = Depends(require_admin)):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM stats WHERE key = ?", (key,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Statistic not found")
        label = payload.label.strip() if payload.label is not None else row["label"]
        value = payload.value if payload.value is not None else row["value"]
        suffix = payload.suffix if payload.suffix is not None else row["suffix"]
        is_placeholder = int(payload.is_placeholder) if payload.is_placeholder is not None else row["is_placeholder"]
        note = payload.note.strip() if payload.note is not None else row["note"]
        conn.execute(
            "UPDATE stats SET label = ?, value = ?, suffix = ?, is_placeholder = ?, note = ?, updated_at = ? WHERE key = ?",
            (label, value, suffix, is_placeholder, note, utc_now(), key),
        )
        updated = conn.execute("SELECT * FROM stats WHERE key = ?", (key,)).fetchone()
        return {**dict(updated), "is_placeholder": bool(updated["is_placeholder"])}
