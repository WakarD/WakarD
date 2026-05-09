# EduBuddy AI - Product Requirements Document

## Original Problem Statement
Build a modern AI-powered educational platform "EduBuddy AI" for students from STD 1 to College Graduate. Platform helps students clear doubts using AI in English, Hindi, and Gujarati. Acts as smart AI teacher, study assistant, and 24/7 learning companion.

Founder: Wakar Dabre.
Core: AI Chatbot, Multi-language (EN/HI/GU), Notes, Quizzes, Mobile responsive, Dashboard, Clean UI.

## Tech Stack
- Frontend: React 19 + Tailwind + Shadcn UI + react-router 7
- Backend: FastAPI + Motor (MongoDB)
- AI: Claude Sonnet 4.5 (text), Gemini 2.5 Flash (audio transcription) — via emergentintegrations + Emergent Universal LLM Key
- Auth: JWT email/password with bcrypt

## User Personas
- Young students (STD 1-5): Need simple explanations, friendly tone
- School students (STD 6-12): Doubt clearing, exam prep, quizzes
- College students (BCA, MCA, Engineering): Concept clarification, programming help

## Implemented (Feb 2026)
- ✅ JWT auth (signup/login/me) with education_level
- ✅ AI Chatbot using Claude Sonnet 4.5 with multi-language system prompt (EN/HI/GU)
- ✅ Voice transcription via Gemini 2.5 Flash (audio file upload)
- ✅ Notes: 20 seeded notes across STD 1-12, BCA, MCA; search + filter + PDF download (reportlab)
- ✅ Quizzes: 6 seeded MCQ quizzes; instant scoring; explanations; progress tracked
- ✅ Dashboard: stats, weak/strong subjects, recent attempts, recommended notes
- ✅ Multi-language UI (EN/HI/GU) with localStorage persistence
- ✅ Dark mode toggle
- ✅ Pages: Home (hero, features, subjects, testimonials, FAQ), Chatbot, Notes, Quiz, Dashboard, Auth, Founder (Wakar Dabre), Contact
- ✅ Mobile responsive layout, glassmorphic navbar
- ✅ Contact form

## Backlog (P1/P2)
- P1: Image upload for homework problems (UI placeholder ready)
- P1: Live chat session history sidebar
- P1: Google OAuth login
- P2: Live classes / video lessons
- P2: Parent dashboard
- P2: Admin panel for adding notes/quizzes
- P2: Personalized study plans

## Architecture Notes
- /api prefix on all backend routes
- MongoDB collections: users, chat_messages, notes, quizzes, quiz_attempts, contact_messages
- All env via REACT_APP_BACKEND_URL / MONGO_URL / DB_NAME / EMERGENT_LLM_KEY / JWT_SECRET
- LLM session_id passed to LlmChat for conversational memory
