import React, { useEffect, useState } from "react";
import axios from "axios";
import { useApp } from "../contexts/AppContext";
import { CheckCircle2, XCircle, RotateCw, Trophy } from "lucide-react";
import { SUBJECTS, EDUCATION_LEVELS } from "../lib/i18n";

export default function Quiz() {
  const { t, API, authHeaders } = useApp();
  const [quizzes, setQuizzes] = useState([]);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [subject, setSubject] = useState("");
  const [level, setLevel] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const r = await axios.get(`${API}/quizzes`, { params: { subject, education_level: level } });
      setQuizzes(r.data.quizzes);
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [subject, level]);

  const start = async (quizMeta) => {
    const r = await axios.get(`${API}/quizzes/${quizMeta.id}`);
    setActive(r.data);
    setAnswers(new Array(r.data.questions.length).fill(-1));
    setResults(null);
  };

  const submit = async () => {
    const r = await axios.post(`${API}/quizzes/submit`, { quiz_id: active.id, answers }, { headers: authHeaders });
    setResults(r.data);
  };

  const reset = () => { setActive(null); setResults(null); setAnswers([]); };

  if (results) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-10" data-testid="quiz-results">
          <div className="card-soft p-10 text-center fade-up">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-blue grid place-items-center text-white shadow-lg shadow-blue-500/30">
              <Trophy className="w-10 h-10" strokeWidth={2.5}/>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black mt-5">{t.quiz.score}</h2>
            <div className="font-display text-6xl md:text-7xl font-black text-gradient-blue mt-3" data-testid="score-display">
              {results.percentage}%
            </div>
            <div className="text-slate-500 mt-2">{results.score} / {results.total} {t.quiz.correct.toLowerCase()}</div>
          </div>

          <div className="mt-8 space-y-4">
            {results.results.map((r, i) => (
              <div key={i} className={`card-soft p-6 border-l-4 ${r.is_correct ? "border-emerald-500" : "border-red-500"}`} data-testid={`result-${i}`}>
                <div className="flex items-start gap-3">
                  {r.is_correct ? <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0"/> : <XCircle className="w-6 h-6 text-red-500 shrink-0"/>}
                  <div className="flex-1">
                    <div className="font-display font-bold">{r.q}</div>
                    <div className="mt-2 text-sm">
                      <div>Your answer: <b className={r.is_correct ? "text-emerald-600" : "text-red-600"}>{r.options[r.user_answer] ?? "—"}</b></div>
                      {!r.is_correct && <div>Correct: <b className="text-emerald-600">{r.options[r.correct_answer]}</b></div>}
                    </div>
                    {r.explanation && <div className="mt-2 text-sm text-slate-600 dark:text-slate-400"><b>{t.quiz.explanation}:</b> {r.explanation}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={reset} className="btn-primary mt-8 inline-flex items-center gap-2" data-testid="quiz-retry">
            <RotateCw className="w-4 h-4"/> {t.quiz.retry}
          </button>
        </div>
      </div>
    );
  }

  if (active) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-10" data-testid="quiz-active">
          <h1 className="font-display text-3xl font-black">{active.title}</h1>
          <div className="text-slate-500 mt-1">{active.subject} · {active.education_level}</div>
          <div className="mt-8 space-y-6">
            {active.questions.map((q, qi) => (
              <div key={qi} className="card-soft p-6">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">{t.quiz.question} {qi + 1}</div>
                <div className="mt-2 font-display text-lg font-bold">{q.q}</div>
                <div className="mt-4 grid gap-2">
                  {q.options.map((opt, oi) => (
                    <button key={oi} onClick={() => { const a = [...answers]; a[qi] = oi; setAnswers(a); }}
                      className={`text-left px-5 py-3 rounded-2xl border-2 transition-all ${answers[qi] === oi ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10" : "border-slate-100 dark:border-slate-700 hover:border-blue-300"}`}
                      data-testid={`q-${qi}-opt-${oi}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <button onClick={submit} disabled={answers.some(a => a < 0)} className="btn-primary disabled:opacity-50" data-testid="quiz-submit">{t.quiz.submit}</button>
            <button onClick={reset} className="btn-secondary">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">EduBuddy</div>
        <h1 className="font-display text-3xl md:text-5xl font-black mt-2">{t.quiz.title}</h1>

        <div className="mt-8 flex flex-wrap gap-3">
          <select value={subject} onChange={e => setSubject(e.target.value)}
            className="rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 px-5 py-3" data-testid="quiz-subject">
            <option value="">All Subjects</option>
            {SUBJECTS.map(s => <option key={s.key}>{s.key}</option>)}
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)}
            className="rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 px-5 py-3" data-testid="quiz-level">
            <option value="">All Levels</option>
            {EDUCATION_LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        {loading ? <div className="mt-12 text-center text-slate-500">Loading…</div> : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {quizzes.map(q => (
              <div key={q.id} className="card-soft p-6" data-testid={`quiz-${q.id}`}>
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">{q.subject} · {q.education_level}</div>
                <h3 className="mt-2 font-display text-xl font-bold">{q.title}</h3>
                <div className="text-sm text-slate-500 mt-2">{q.questions?.length || 0} questions</div>
                <button onClick={() => start(q)} className="btn-primary mt-5 text-sm py-2" data-testid={`start-${q.id}`}>{t.quiz.start}</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
