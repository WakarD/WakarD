import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://study-buddy-1113.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

UNIQUE_EMAIL = f"test_{uuid.uuid4().hex[:8]}@edu.com"
UNIQUE_PWD = "Test1234!"
EXISTING_EMAIL = "test1@edu.com"
EXISTING_PWD = "test1234"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def signup_token(session):
    r = session.post(f"{API}/auth/signup", json={
        "name": "Test User", "email": UNIQUE_EMAIL,
        "password": UNIQUE_PWD, "education_level": "STD 10"
    })
    assert r.status_code == 200, r.text
    data = r.json()
    assert "token" in data and data["user"]["email"] == UNIQUE_EMAIL
    return data["token"]


@pytest.fixture(scope="session")
def login_token(session):
    r = session.post(f"{API}/auth/login", json={"email": EXISTING_EMAIL, "password": EXISTING_PWD})
    if r.status_code != 200:
        # create existing test user if missing
        session.post(f"{API}/auth/signup", json={"name": "Test1", "email": EXISTING_EMAIL,
                                                  "password": EXISTING_PWD, "education_level": "STD 10"})
        r = session.post(f"{API}/auth/login", json={"email": EXISTING_EMAIL, "password": EXISTING_PWD})
    assert r.status_code == 200, r.text
    return r.json()["token"]


# ----- HEALTH -----
def test_health(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert "EduBuddy" in r.json().get("message", "")


# ----- AUTH -----
def test_signup_duplicate(session, signup_token):
    r = session.post(f"{API}/auth/signup", json={
        "name": "Dup", "email": UNIQUE_EMAIL,
        "password": "x12345", "education_level": "STD 10"
    })
    assert r.status_code == 400


def test_login_wrong_password(session):
    r = session.post(f"{API}/auth/login", json={"email": EXISTING_EMAIL, "password": "wrong_pw_xyz"})
    assert r.status_code == 401


def test_auth_me(session, login_token):
    r = session.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {login_token}"})
    assert r.status_code == 200
    assert r.json()["user"]["email"] == EXISTING_EMAIL


# ----- CHAT -----
def test_chat_send_en(session):
    r = session.post(f"{API}/chat/send", json={"message": "What is 2 plus 3?", "language": "en"}, timeout=90)
    assert r.status_code == 200, r.text
    reply = r.json()["reply"]
    assert reply and len(reply) > 5


def test_chat_send_hi(session):
    r = session.post(f"{API}/chat/send", json={"message": "अंश क्या है?", "language": "hi"}, timeout=90)
    assert r.status_code == 200
    reply = r.json()["reply"]
    # Devanagari range check
    assert any("\u0900" <= ch <= "\u097F" for ch in reply), f"No Devanagari in: {reply[:120]}"


def test_chat_send_gu(session):
    r = session.post(f"{API}/chat/send", json={"message": "બે વત્તા ત્રણ કેટલા?", "language": "gu"}, timeout=90)
    assert r.status_code == 200
    reply = r.json()["reply"]
    assert any("\u0A80" <= ch <= "\u0AFF" for ch in reply), f"No Gujarati in: {reply[:120]}"


# ----- NOTES -----
def test_notes_list(session):
    r = session.get(f"{API}/notes")
    assert r.status_code == 200
    notes = r.json()["notes"]
    assert len(notes) >= 18  # ~20 seeded English


def test_notes_filter_subject(session):
    r = session.get(f"{API}/notes", params={"subject": "Mathematics"})
    assert r.status_code == 200
    notes = r.json()["notes"]
    assert all(n["subject"] == "Mathematics" for n in notes)
    assert len(notes) >= 1


def test_notes_search(session):
    r = session.get(f"{API}/notes", params={"q": "fraction"})
    assert r.status_code == 200
    assert len(r.json()["notes"]) >= 1


def test_notes_search_regex_injection_protected(session):
    """Security: q='.*' should be escaped and return 0 results, not all."""
    r = session.get(f"{API}/notes", params={"q": ".*"})
    assert r.status_code == 200
    notes = r.json()["notes"]
    assert len(notes) == 0, f"Regex injection vulnerability: got {len(notes)} notes for q='.*'"


def test_notes_search_regex_injection_special_chars(session):
    """Security: special regex chars should not cause errors."""
    for q in ["[", "(", "\\", "+", "^.*$"]:
        r = session.get(f"{API}/notes", params={"q": q})
        assert r.status_code == 200, f"Failed for q={q!r}: {r.text}"


# ----- SECURITY: AUTH -----
def test_dashboard_no_token(session):
    r = session.get(f"{API}/dashboard")
    assert r.status_code in (401, 403)


def test_dashboard_tampered_token(session):
    r = session.get(f"{API}/dashboard", headers={"Authorization": "Bearer not.a.valid.jwt.token"})
    assert r.status_code in (401, 403)


def test_signup_invalid_email(session):
    r = session.post(f"{API}/auth/signup", json={
        "name": "X", "email": "not-an-email", "password": "abc12345", "education_level": "STD 10"
    })
    assert r.status_code in (400, 422)


def test_login_nosql_injection(session):
    r = session.post(f"{API}/auth/login", json={"email": {"$ne": None}, "password": {"$ne": None}})
    # Should not authenticate; either reject as invalid input or 401
    assert r.status_code in (400, 401, 422)


def test_note_get_and_pdf(session):
    r = session.get(f"{API}/notes")
    note_id = r.json()["notes"][0]["id"]
    r2 = session.get(f"{API}/notes/{note_id}")
    assert r2.status_code == 200
    assert r2.json()["id"] == note_id
    rp = session.get(f"{API}/notes/{note_id}/pdf")
    assert rp.status_code == 200
    assert "application/pdf" in rp.headers.get("content-type", "")
    assert len(rp.content) > 500


# ----- QUIZZES -----
def test_quizzes_list_hidden_correct(session):
    r = session.get(f"{API}/quizzes")
    assert r.status_code == 200
    qs = r.json()["quizzes"]
    assert len(qs) >= 6
    for qz in qs:
        for q in qz.get("questions", []):
            assert "correct" not in q


def test_quiz_get_and_submit(session, login_token):
    r = session.get(f"{API}/quizzes")
    quiz_meta = r.json()["quizzes"][0]
    qid = quiz_meta["id"]
    r2 = session.get(f"{API}/quizzes/{qid}")
    assert r2.status_code == 200
    full = r2.json()
    for q in full["questions"]:
        assert "correct" not in q
    answers = [0] * len(full["questions"])
    r3 = session.post(f"{API}/quizzes/submit",
                      json={"quiz_id": qid, "answers": answers},
                      headers={"Authorization": f"Bearer {login_token}"})
    assert r3.status_code == 200
    body = r3.json()
    assert "score" in body and "total" in body and "percentage" in body
    assert len(body["results"]) == len(full["questions"])
    assert "explanation" in body["results"][0]


# ----- DASHBOARD -----
def test_dashboard(session, login_token):
    r = session.get(f"{API}/dashboard", headers={"Authorization": f"Bearer {login_token}"})
    assert r.status_code == 200
    d = r.json()
    for k in ["stats", "recent_attempts", "weak_subjects", "strong_subjects", "recommended_notes"]:
        assert k in d


# ----- CONTACT -----
def test_contact(session):
    r = session.post(f"{API}/contact", json={
        "name": "TEST_user", "email": "TEST_contact@edu.com", "message": "hi"
    })
    assert r.status_code == 200
    assert r.json()["ok"] is True
