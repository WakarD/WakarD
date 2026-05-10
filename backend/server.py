from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt
import io
import re
import tempfile

from emergentintegrations.llm.chat import LlmChat, UserMessage, FileContentWithMimeType

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ['EMERGENT_LLM_KEY']
JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALG = "HS256"
JWT_EXP_DAYS = 30

app = FastAPI(title="EduBuddy AI API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)


# -------------------- MODELS --------------------
class UserSignup(BaseModel):
    name: str
    email: EmailStr
    password: str
    education_level: str = "STD 10"  # e.g. STD 1..12, Diploma, BCA, MCA, Engineering, Commerce, Arts, Science


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserPublic(BaseModel):
    id: str
    name: str
    email: str
    education_level: str
    created_at: str


class ChatSendRequest(BaseModel):
    session_id: Optional[str] = None
    message: str
    language: str = "en"  # en / hi / gu
    education_level: Optional[str] = None
    subject: Optional[str] = None


class NoteCreate(BaseModel):
    title: str
    subject: str
    education_level: str
    content: str
    language: str = "en"


class QuizSubmit(BaseModel):
    quiz_id: str
    answers: List[int]  # selected option index per question


# -------------------- AUTH HELPERS --------------------
def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode(), bcrypt.gensalt()).decode()


def verify_password(pw: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(pw.encode(), hashed.encode())
    except Exception:
        return False


def create_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=JWT_EXP_DAYS),
        "iat": datetime.now(timezone.utc),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


async def get_current_user(creds: HTTPAuthorizationCredentials = Depends(security)):
    if not creds:
        raise HTTPException(status_code=401, detail="Missing token")
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALG])
        user_id = payload["sub"]
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


async def optional_user(creds: HTTPAuthorizationCredentials = Depends(security)):
    if not creds:
        return None
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALG])
        user_id = payload["sub"]
    except jwt.PyJWTError:
        return None
    return await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})


# -------------------- ROUTES: HEALTH --------------------
@api_router.get("/")
async def root():
    return {"message": "EduBuddy AI API ready"}


# -------------------- ROUTES: AUTH --------------------
@api_router.post("/auth/signup")
async def signup(payload: UserSignup):
    existing = await db.users.find_one({"email": payload.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = {
        "id": str(uuid.uuid4()),
        "name": payload.name,
        "email": payload.email.lower(),
        "password": hash_password(payload.password),
        "education_level": payload.education_level,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.users.insert_one(user)
    token = create_token(user["id"])
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "education_level": user["education_level"],
            "created_at": user["created_at"],
        },
    }


@api_router.post("/auth/login")
async def login(payload: UserLogin):
    user = await db.users.find_one({"email": payload.email.lower()})
    if not user or not verify_password(payload.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(user["id"])
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "education_level": user["education_level"],
            "created_at": user["created_at"],
        },
    }


@api_router.get("/auth/me")
async def me(user=Depends(get_current_user)):
    return {"user": user}


# -------------------- ROUTES: AI CHAT --------------------
LANG_NAMES = {"en": "English", "hi": "Hindi", "gu": "Gujarati"}


def build_system_prompt(language: str, level: Optional[str], subject: Optional[str]) -> str:
    lang_name = LANG_NAMES.get(language, "English")
    level_part = f" The student is at level: {level}." if level else ""
    subj_part = f" Focus subject: {subject}." if subject else ""
    return (
        f"You are EduBuddy AI, a friendly, patient teacher for students from STD 1 to college graduates."
        f" Always respond ONLY in {lang_name} (use the native script for Hindi=Devanagari and Gujarati=ગુજરાતી)."
        f" Explain concepts step-by-step, use simple words, give relatable examples, and end with a short summary."
        f" Use bullet points and short paragraphs.{level_part}{subj_part}"
    )


@api_router.post("/chat/send")
async def chat_send(payload: ChatSendRequest, user=Depends(optional_user)):
    session_id = payload.session_id or str(uuid.uuid4())
    user_id = user["id"] if user else "guest"
    level = payload.education_level or (user["education_level"] if user else None)

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=build_system_prompt(payload.language, level, payload.subject),
    ).with_model("anthropic", "claude-sonnet-4-5-20250929")

    try:
        ai_response = await chat.send_message(UserMessage(text=payload.message))
    except Exception as e:
        logging.exception("LLM error")
        raise HTTPException(status_code=500, detail=f"AI error: {str(e)}")

    now = datetime.now(timezone.utc).isoformat()
    await db.chat_messages.insert_many([
        {"id": str(uuid.uuid4()), "session_id": session_id, "user_id": user_id,
         "role": "user", "content": payload.message, "language": payload.language, "created_at": now},
        {"id": str(uuid.uuid4()), "session_id": session_id, "user_id": user_id,
         "role": "assistant", "content": ai_response, "language": payload.language, "created_at": now},
    ])

    return {"session_id": session_id, "reply": ai_response}


@api_router.get("/chat/history/{session_id}")
async def chat_history(session_id: str):
    msgs = await db.chat_messages.find(
        {"session_id": session_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(500)
    return {"messages": msgs}


@api_router.get("/chat/sessions")
async def chat_sessions(user=Depends(get_current_user)):
    pipeline = [
        {"$match": {"user_id": user["id"]}},
        {"$sort": {"created_at": -1}},
        {"$group": {"_id": "$session_id", "last": {"$first": "$content"}, "ts": {"$first": "$created_at"}}},
        {"$sort": {"ts": -1}},
        {"$limit": 30},
    ]
    rows = await db.chat_messages.aggregate(pipeline).to_list(30)
    return {"sessions": [{"session_id": r["_id"], "preview": r["last"][:80], "ts": r["ts"]} for r in rows]}


# -------------------- ROUTES: VOICE TRANSCRIBE --------------------
@api_router.post("/voice/transcribe")
async def voice_transcribe(file: UploadFile = File(...), language: str = Form("en")):
    suffix = Path(file.filename or "audio.webm").suffix or ".webm"
    contents = await file.read()
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(contents)
        tmp_path = tmp.name

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=f"transcribe-{uuid.uuid4()}",
            system_message=(
                f"You are an expert speech transcriber. The audio is in "
                f"{LANG_NAMES.get(language, 'English')}. Transcribe the audio EXACTLY as spoken, "
                f"in the appropriate native script (Devanagari for Hindi, ગુજરાતી for Gujarati). "
                f"Return ONLY the raw transcription text, no preamble, no quotes, no explanation."
            ),
        ).with_model("gemini", "gemini-2.5-flash")

        mime = file.content_type or "audio/webm"
        audio_file = FileContentWithMimeType(file_path=tmp_path, mime_type=mime)
        text = await chat.send_message(
            UserMessage(text="Transcribe this audio.", file_contents=[audio_file])
        )
        return {"text": (text or "").strip()}
    except Exception as e:
        logging.exception("transcribe error")
        raise HTTPException(status_code=500, detail=f"Transcription failed: {str(e)}")
    finally:
        try:
            os.unlink(tmp_path)
        except Exception:
            pass


# -------------------- ROUTES: NOTES --------------------
@api_router.get("/notes")
async def list_notes(subject: Optional[str] = None, education_level: Optional[str] = None,
                     language: str = "en", q: Optional[str] = None):
    query = {"language": language}
    if subject:
        query["subject"] = subject
    if education_level:
        query["education_level"] = education_level
    if q:
        safe_q = re.escape(q)
        query["$or"] = [
            {"title": {"$regex": safe_q, "$options": "i"}},
            {"content": {"$regex": safe_q, "$options": "i"}},
        ]
    notes = await db.notes.find(query, {"_id": 0}).limit(200).to_list(200)
    return {"notes": notes}


@api_router.get("/notes/{note_id}")
async def get_note(note_id: str):
    note = await db.notes.find_one({"id": note_id}, {"_id": 0})
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note


@api_router.get("/notes/{note_id}/pdf")
async def note_pdf(note_id: str):
    note = await db.notes.find_one({"id": note_id}, {"_id": 0})
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import getSampleStyleSheet
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=A4)
    styles = getSampleStyleSheet()
    story = [
        Paragraph(f"<b>{note['title']}</b>", styles["Title"]),
        Spacer(1, 8),
        Paragraph(f"{note['subject']} • {note['education_level']}", styles["Italic"]),
        Spacer(1, 16),
    ]
    for line in note["content"].split("\n"):
        if line.strip():
            story.append(Paragraph(line, styles["BodyText"]))
            story.append(Spacer(1, 6))
    doc.build(story)
    buf.seek(0)
    return StreamingResponse(
        buf, media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{note["title"]}.pdf"'},
    )


# -------------------- ROUTES: QUIZZES --------------------
@api_router.get("/quizzes")
async def list_quizzes(subject: Optional[str] = None, education_level: Optional[str] = None):
    query = {}
    if subject:
        query["subject"] = subject
    if education_level:
        query["education_level"] = education_level
    quizzes = await db.quizzes.find(query, {"_id": 0, "questions.correct": 0}).to_list(200)
    return {"quizzes": quizzes}


@api_router.get("/quizzes/{quiz_id}")
async def get_quiz(quiz_id: str):
    # hide correct answer indexes for taking
    quiz = await db.quizzes.find_one({"id": quiz_id}, {"_id": 0})
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    safe_questions = [{"q": q["q"], "options": q["options"]} for q in quiz["questions"]]
    return {**quiz, "questions": safe_questions}


@api_router.post("/quizzes/submit")
async def submit_quiz(payload: QuizSubmit, user=Depends(optional_user)):
    quiz = await db.quizzes.find_one({"id": payload.quiz_id}, {"_id": 0})
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    results = []
    score = 0
    for i, q in enumerate(quiz["questions"]):
        user_ans = payload.answers[i] if i < len(payload.answers) else -1
        is_correct = user_ans == q["correct"]
        if is_correct:
            score += 1
        results.append({
            "q": q["q"],
            "options": q["options"],
            "user_answer": user_ans,
            "correct_answer": q["correct"],
            "explanation": q.get("explanation", ""),
            "is_correct": is_correct,
        })
    total = len(quiz["questions"])
    percentage = round(score * 100 / total) if total else 0

    if user:
        await db.quiz_attempts.insert_one({
            "id": str(uuid.uuid4()),
            "user_id": user["id"],
            "quiz_id": quiz["id"],
            "quiz_title": quiz["title"],
            "subject": quiz["subject"],
            "score": score,
            "total": total,
            "percentage": percentage,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    return {
        "score": score, "total": total, "percentage": percentage,
        "results": results, "title": quiz["title"],
    }


# -------------------- ROUTES: DASHBOARD --------------------
@api_router.get("/dashboard")
async def dashboard(user=Depends(get_current_user)):
    attempts = await db.quiz_attempts.find(
        {"user_id": user["id"]}, {"_id": 0}
    ).sort("created_at", -1).limit(50).to_list(50)
    total_quizzes = len(attempts)
    avg_score = round(sum(a["percentage"] for a in attempts) / total_quizzes) if attempts else 0

    # weak subjects = subjects with avg < 60
    by_subject = {}
    for a in attempts:
        by_subject.setdefault(a["subject"], []).append(a["percentage"])
    weak = [s for s, v in by_subject.items() if sum(v) / len(v) < 60]
    strong = [s for s, v in by_subject.items() if sum(v) / len(v) >= 80]

    chats = await db.chat_messages.count_documents({"user_id": user["id"]})

    # recommended notes by user level
    recommended = await db.notes.find(
        {"education_level": user["education_level"]}, {"_id": 0}
    ).limit(4).to_list(4)

    return {
        "stats": {
            "total_quizzes": total_quizzes,
            "avg_score": avg_score,
            "chats": chats,
            "streak": min(total_quizzes, 7),
        },
        "recent_attempts": attempts[:6],
        "weak_subjects": weak,
        "strong_subjects": strong,
        "recommended_notes": recommended,
    }


# -------------------- ROUTES: CONTACT --------------------
class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str


@api_router.post("/contact")
async def contact(payload: ContactMessage):
    await db.contact_messages.insert_one({
        "id": str(uuid.uuid4()),
        "name": payload.name,
        "email": payload.email,
        "message": payload.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return {"ok": True}


# -------------------- SEED DATA --------------------
SEED_NOTES = [
    # STD 1-5 (foundational)
    {"title": "Counting 1 to 100", "subject": "Mathematics", "education_level": "STD 1",
     "content": "Numbers help us count things.\n• 1, 2, 3 ... up to 10 are basic numbers.\n• Then we count 11-20, 21-30 and so on.\n• Practice tip: Count fingers, toys, and steps.\nKey takeaway: Counting builds the base for all math."},
    {"title": "Parts of a Plant", "subject": "Science", "education_level": "STD 3",
     "content": "Plants have main parts:\n• Roots — absorb water from soil.\n• Stem — supports the plant and carries water.\n• Leaves — make food using sunlight (photosynthesis).\n• Flowers — make seeds for new plants.\nRemember: Roots drink, leaves cook, flowers create."},
    {"title": "Simple Tenses", "subject": "English", "education_level": "STD 5",
     "content": "Tenses tell us when an action happens.\n• Present: I play cricket.\n• Past: I played cricket.\n• Future: I will play cricket.\nTip: Add -ed for past, will for future."},
    # STD 6-10
    {"title": "Fractions and Decimals", "subject": "Mathematics", "education_level": "STD 6",
     "content": "A fraction shows part of a whole, e.g. 1/2.\nDecimal is another way: 1/2 = 0.5.\n• Add fractions with same denominator: 1/4 + 2/4 = 3/4.\n• Multiply: (a/b) × (c/d) = ac/bd.\nPractice converting fractions to decimals daily."},
    {"title": "Photosynthesis", "subject": "Biology", "education_level": "STD 7",
     "content": "Photosynthesis is how plants make food.\n• Inputs: sunlight, water, CO2.\n• Output: glucose + oxygen.\n• Equation: 6CO2 + 6H2O → C6H12O6 + 6O2.\nWithout photosynthesis, life on Earth wouldn't exist."},
    {"title": "Newton's Laws of Motion", "subject": "Physics", "education_level": "STD 9",
     "content": "Three laws by Sir Isaac Newton:\n1. An object stays at rest or in motion unless a force acts.\n2. F = m × a (force = mass × acceleration).\n3. Every action has equal and opposite reaction.\nExample: Rocket launch uses 3rd law."},
    {"title": "Acids, Bases and Salts", "subject": "Chemistry", "education_level": "STD 10",
     "content": "Acids release H+ ions; bases release OH- ions.\n• pH < 7 = acidic, pH > 7 = basic, pH = 7 = neutral.\n• Examples: HCl (acid), NaOH (base), NaCl (salt).\nIndicators like litmus help identify them."},
    {"title": "Quadratic Equations", "subject": "Mathematics", "education_level": "STD 10",
     "content": "Standard form: ax² + bx + c = 0.\n• Quadratic formula: x = (-b ± √(b²-4ac)) / 2a.\n• Discriminant D = b² - 4ac decides nature of roots.\nPractice with simple values to master it."},
    # STD 11-12
    {"title": "Limits and Continuity", "subject": "Mathematics", "education_level": "STD 12",
     "content": "Limit describes the value a function approaches.\n• lim x→a f(x) = L.\n• A function is continuous if no breaks/jumps at x = a.\nUseful for understanding derivatives and integrals."},
    {"title": "Cell Division", "subject": "Biology", "education_level": "STD 11",
     "content": "Two main types:\n• Mitosis — body cells; identical daughter cells.\n• Meiosis — gametes; reduces chromosomes by half.\nCrucial for growth, repair and reproduction."},
    # BCA / MCA
    {"title": "Introduction to Python", "subject": "Programming", "education_level": "BCA",
     "content": "Python is a high-level, interpreted language.\n• Variables: x = 5\n• Lists: nums = [1,2,3]\n• Loop: for n in nums: print(n)\n• Function: def add(a,b): return a+b\nGreat for AI, web, automation."},
    {"title": "Data Structures: Stack & Queue", "subject": "Computer Science", "education_level": "BCA",
     "content": "Stack — LIFO (Last In First Out). Operations: push, pop.\nQueue — FIFO (First In First Out). Operations: enqueue, dequeue.\nUsed in browser history, OS scheduling, BFS/DFS algorithms."},
    {"title": "Database Normalization", "subject": "Computer Science", "education_level": "MCA",
     "content": "Normalization removes redundancy in databases.\n• 1NF: atomic columns.\n• 2NF: 1NF + no partial dependency.\n• 3NF: 2NF + no transitive dependency.\nResult: cleaner, less redundant tables."},
    {"title": "Operating System Processes", "subject": "Computer Science", "education_level": "MCA",
     "content": "A process is a program in execution.\nStates: New, Ready, Running, Waiting, Terminated.\nScheduling algorithms: FCFS, SJF, Round Robin.\nKey concept: Context switching enables multitasking."},
    # Engineering
    {"title": "Ohm's Law", "subject": "Physics", "education_level": "Engineering",
     "content": "V = I × R\n• V = Voltage (volts)\n• I = Current (amperes)\n• R = Resistance (ohms)\nFundamental to all electrical circuits."},
    # History / Geography / Economics
    {"title": "Indian Independence", "subject": "History", "education_level": "STD 8",
     "content": "India gained independence on 15 August 1947.\n• Key leaders: Mahatma Gandhi, Nehru, Patel, Bhagat Singh.\n• Major movements: Non-Cooperation (1920), Quit India (1942).\nA story of unity, sacrifice, and freedom."},
    {"title": "Climate Zones of the World", "subject": "Geography", "education_level": "STD 7",
     "content": "Earth has three major climate zones:\n• Tropical (near equator) — hot, humid.\n• Temperate — moderate seasons.\n• Polar — extremely cold.\nClimate decides flora, fauna and human life."},
    {"title": "Demand and Supply", "subject": "Economics", "education_level": "STD 11",
     "content": "Demand: quantity buyers want at a given price.\nSupply: quantity producers offer at a given price.\nMarket price = where demand meets supply (equilibrium).\nBackbone of every economy."},
    # Hindi / Gujarati notes (sample bilingual)
    {"title": "हिंदी व्याकरण: संज्ञा", "subject": "Hindi", "education_level": "STD 6",
     "content": "संज्ञा वह शब्द है जो किसी व्यक्ति, स्थान, वस्तु या भाव का नाम बताता है।\n• व्यक्तिवाचक: राम, दिल्ली\n• जातिवाचक: लड़का, शहर\n• भाववाचक: सुख, दुख\nयाद रखें: नाम बताने वाला हर शब्द संज्ञा है।"},
    {"title": "ગુજરાતી વ્યાકરણ: નામ", "subject": "Gujarati", "education_level": "STD 6",
     "content": "નામ એ શબ્દ છે જે વ્યક્તિ, સ્થળ કે વસ્તુનું નામ આપે છે.\n• વ્યક્તિવાચક: રામ, અમદાવાદ\n• જાતિવાચક: છોકરો, શહેર\n• ભાવવાચક: સુખ, દુ:ખ\nટૂંકમાં: જે કોઈનું નામ બતાવે તે નામ."},
]

SEED_QUIZZES = [
    {"title": "Basic Math Quiz", "subject": "Mathematics", "education_level": "STD 5", "language": "en",
     "questions": [
         {"q": "What is 12 + 7?", "options": ["18", "19", "20", "21"], "correct": 1, "explanation": "12 + 7 = 19."},
         {"q": "What is 9 × 8?", "options": ["63", "72", "81", "64"], "correct": 1, "explanation": "9 × 8 = 72."},
         {"q": "Half of 50 is?", "options": ["20", "25", "30", "15"], "correct": 1, "explanation": "50 / 2 = 25."},
         {"q": "What comes after 99?", "options": ["98", "100", "101", "1000"], "correct": 1, "explanation": "After 99 comes 100."},
         {"q": "Which is even?", "options": ["3", "5", "8", "11"], "correct": 2, "explanation": "8 is divisible by 2."},
     ]},
    {"title": "Science: Plants & Animals", "subject": "Science", "education_level": "STD 7", "language": "en",
     "questions": [
         {"q": "Plants make food using?", "options": ["Moonlight", "Sunlight", "Wind", "Soil"], "correct": 1, "explanation": "Photosynthesis uses sunlight."},
         {"q": "What gas do plants release?", "options": ["CO2", "Nitrogen", "Oxygen", "Helium"], "correct": 2, "explanation": "Plants release oxygen."},
         {"q": "Largest mammal?", "options": ["Elephant", "Blue Whale", "Giraffe", "Lion"], "correct": 1, "explanation": "Blue whale is the largest mammal."},
         {"q": "Roots absorb?", "options": ["Air", "Water", "Light", "Salt"], "correct": 1, "explanation": "Roots absorb water and minerals."},
     ]},
    {"title": "Physics: Motion", "subject": "Physics", "education_level": "STD 9", "language": "en",
     "questions": [
         {"q": "F = m × ?", "options": ["v", "a", "t", "s"], "correct": 1, "explanation": "Force = mass × acceleration."},
         {"q": "Unit of force?", "options": ["Joule", "Newton", "Pascal", "Watt"], "correct": 1, "explanation": "Force is measured in Newtons."},
         {"q": "Acceleration unit?", "options": ["m/s", "m/s²", "kg", "N"], "correct": 1, "explanation": "Acceleration is m/s²."},
     ]},
    {"title": "Programming: Python Basics", "subject": "Programming", "education_level": "BCA", "language": "en",
     "questions": [
         {"q": "Which is a list in Python?", "options": ["{1,2,3}", "[1,2,3]", "(1,2,3)", "<1,2,3>"], "correct": 1, "explanation": "Lists use square brackets."},
         {"q": "How to print Hello?", "options": ["echo 'Hello'", "print('Hello')", "console.log('Hello')", "puts 'Hello'"], "correct": 1, "explanation": "print() is Python's output function."},
         {"q": "Symbol for comments?", "options": ["//", "#", "/*", "--"], "correct": 1, "explanation": "Python uses # for comments."},
         {"q": "len([1,2,3]) returns?", "options": ["2", "3", "4", "Error"], "correct": 1, "explanation": "len returns 3."},
     ]},
    {"title": "Computer Science: DBMS", "subject": "Computer Science", "education_level": "MCA", "language": "en",
     "questions": [
         {"q": "Primary key must be?", "options": ["Null", "Unique", "Repeated", "Optional"], "correct": 1, "explanation": "Primary key is unique and not null."},
         {"q": "SQL stands for?", "options": ["Strong Query Lang", "Structured Query Language", "System QL", "Simple QL"], "correct": 1, "explanation": "Structured Query Language."},
         {"q": "Which is DDL?", "options": ["SELECT", "INSERT", "CREATE", "UPDATE"], "correct": 2, "explanation": "CREATE is a Data Definition command."},
     ]},
    {"title": "English Grammar", "subject": "English", "education_level": "STD 6", "language": "en",
     "questions": [
         {"q": "Past tense of 'go'?", "options": ["goed", "went", "gone", "going"], "correct": 1, "explanation": "Past tense of go is went."},
         {"q": "Choose noun: She is happy.", "options": ["She", "is", "happy", "None"], "correct": 0, "explanation": "She is a pronoun-noun."},
         {"q": "Plural of 'child'?", "options": ["childs", "children", "childes", "child"], "correct": 1, "explanation": "Plural of child is children."},
     ]},
]


@app.on_event("startup")
async def startup_seed():
    # Seed once if collections are empty
    if await db.notes.count_documents({}) == 0:
        notes = []
        for n in SEED_NOTES:
            notes.append({
                "id": str(uuid.uuid4()),
                **n,
                "language": n.get("language", "en"),
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
        await db.notes.insert_many(notes)
        logging.info(f"Seeded {len(notes)} notes")
    if await db.quizzes.count_documents({}) == 0:
        quizzes = []
        for qz in SEED_QUIZZES:
            quizzes.append({
                "id": str(uuid.uuid4()),
                **qz,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
        await db.quizzes.insert_many(quizzes)
        logging.info(f"Seeded {len(quizzes)} quizzes")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)
