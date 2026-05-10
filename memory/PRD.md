# EduBuddy AI - Product Requirements Document

## Original Problem Statement
Build a modern AI-powered educational platform "EduBuddy AI" for students from STD 1 to College Graduate. Platform helps students clear doubts using AI in English, Hindi, and Gujarati. Acts as smart AI teacher, study assistant, and 24/7 learning companion.

Founder: Wakar Dabre.

## Tech Stack
- Frontend: React 19 + Tailwind + Shadcn UI + react-router 7
- Backend: FastAPI + Motor (MongoDB)
- AI: Claude Sonnet 4.5 (text), Gemini 2.5 Flash (audio transcription) — via emergentintegrations + Emergent Universal LLM Key
- Auth: JWT email/password with bcrypt

## User Personas
- Young students (STD 1-5): Need simple explanations, friendly tone
- School students (STD 6-12): Doubt clearing, exam prep, quizzes
- College students (BCA, MCA, Engineering): Concept clarification, programming help

## Phase 1 — Implemented & Deployed (Feb 2026) ✅
- ✅ JWT auth (signup/login/me) with education_level, bcrypt hashing
- ✅ AI Chatbot using Claude Sonnet 4.5 with multi-language system prompt (EN/HI/GU)
- ✅ Voice transcription via Gemini 2.5 Flash (audio file upload)
- ✅ Notes: 20 seeded notes across STD 1-12, BCA, MCA; search + filter + PDF download (reportlab)
- ✅ Quizzes: 6 seeded MCQ quizzes; instant scoring; explanations; progress tracked
- ✅ Dashboard: stats, weak/strong subjects, recent attempts, recommended notes
- ✅ Multi-language UI (EN/हिंदी/ગુજરાતી) with localStorage persistence; AI replies in selected language with native scripts
- ✅ Dark mode toggle
- ✅ Pages: Home (hero, features, subjects, testimonials, FAQ), Chatbot, Notes, Quiz, Dashboard, Auth, Founder (Wakar Dabre with real photo), Contact
- ✅ Mobile-first responsive layout, glassmorphic navbar
- ✅ All tap targets ≥44×44 (WCAG/Apple guideline)
- ✅ Mobile language switcher always visible
- ✅ Security: re.escape() on regex search, JWT validation, bcrypt password hashing
- ✅ Contact form

### Phase 1 QA Stats (final iteration)
- Backend: 21/21 pytest pass
- Frontend: 100% across 4 viewports (360, 390, 768, 1440)
- Deployment scan: PASS (zero blockers)

## Phase 2 — Planned (post-launch / after first cohort)

### Feature additions
- [ ] Real student testimonials (replace placeholders on Home page)
- [ ] Wire real social profile URLs in `/app/frontend/src/pages/Founder.jsx` (`SOCIALS` array)
- [ ] Image upload for homework problems (UI placeholder ready, needs vision-model wiring on `/api/chat/send`)
- [ ] Chat session history sidebar for returning students
- [ ] Google OAuth login (in addition to JWT email/password)
- [ ] Admin panel to add/edit notes & quizzes without code
- [ ] Personalized study plans driven by quiz weak-subjects
- [ ] Daily Doubt of the Day (curated micro-lesson on Home)
- [ ] WhatsApp-shareable AI replies (organic growth lever)
- [ ] Daily streak + classmate leaderboard

### Technical / non-functional improvements (deferred from Phase 1 QA)
- [ ] **Auth storage**: migrate JWT from `localStorage` → `httpOnly` Set-Cookie with CSRF token. Requires:
  - Backend: `Set-Cookie` on login/signup, `SameSite=Lax`, `Secure`, CSRF middleware
  - Frontend: `axios.defaults.withCredentials = true`, drop `Authorization` header pattern
  - CORS: tighten `CORS_ORIGINS` from `*` to specific domains, add `allow_credentials=True`
- [ ] **Backend modularization**: split `server.py` (~600 lines) into `routers/{auth,chat,notes,quizzes,dashboard,contact}.py` + `services/seed.py` + `core/auth.py`
- [ ] **Frontend complexity**: refactor `Chatbot.jsx` (cyclomatic 24) by extracting `useChat` hook, `useVoiceRecord` hook, and `<Message>` / `<ChatComposer>` components. Refactor `Quiz.jsx` similarly with `useQuizSession` hook.
- [ ] **Pre-prod hardening**: rotate `JWT_SECRET` from default; consider Redis-backed session blacklist for logout
- [ ] **Live classes / video lessons** (Phase 2-late)
- [ ] **Parent dashboard** (Phase 2-late)

## Architecture Notes
- /api prefix on all backend routes
- MongoDB collections: users, chat_messages, notes, quizzes, quiz_attempts, contact_messages
- All env via REACT_APP_BACKEND_URL / MONGO_URL / DB_NAME / EMERGENT_LLM_KEY / JWT_SECRET
- LLM session_id passed to LlmChat for conversational memory

## Status: 🚀 Phase 1 deployed and stable. Ready for student onboarding.
