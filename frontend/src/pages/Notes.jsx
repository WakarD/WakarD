import React, { useEffect, useState } from "react";
import axios from "axios";
import { useApp } from "../contexts/AppContext";
import { useSearchParams } from "react-router-dom";
import { Search, Download, BookOpen, X } from "lucide-react";
import { SUBJECTS, EDUCATION_LEVELS } from "../lib/i18n";

export default function Notes() {
  const { t, lang, API } = useApp();
  const [params, setParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [level, setLevel] = useState("");
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const r = await axios.get(`${API}/notes`, { params: { subject, education_level: level, q, language: "en" } });
      setNotes(r.data.notes);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchNotes(); /* eslint-disable-next-line */ }, [subject, level, q]);

  const downloadPdf = async (note) => {
    const url = `${API}/notes/${note.id}/pdf`;
    window.open(url, "_blank");
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">EduBuddy</div>
        <h1 className="font-display text-3xl md:text-5xl font-black mt-2">{t.notes.title}</h1>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 relative">
            <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={t.notes.search}
              className="w-full pl-12 pr-5 py-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
              data-testid="notes-search" />
          </div>
          <select value={subject} onChange={e => { setSubject(e.target.value); setParams(e.target.value ? { subject: e.target.value } : {}); }}
            className="md:col-span-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 px-5 py-3" data-testid="notes-subject">
            <option value="">All Subjects</option>
            {SUBJECTS.map(s => <option key={s.key}>{s.key}</option>)}
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)}
            className="md:col-span-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 px-5 py-3" data-testid="notes-level">
            <option value="">All Levels</option>
            {EDUCATION_LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="mt-12 text-center text-slate-500">Loading…</div>
        ) : notes.length === 0 ? (
          <div className="mt-16 text-center text-slate-500" data-testid="notes-empty">{t.notes.empty}</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map(n => (
              <div key={n.id} className="card-soft p-6 flex flex-col" data-testid={`note-${n.id}`}>
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">{n.subject} · {n.education_level}</div>
                <h3 className="mt-2 font-display text-xl font-bold">{n.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm line-clamp-3">{n.content}</p>
                <div className="mt-5 flex items-center gap-2">
                  <button onClick={() => setActive(n)} className="btn-secondary py-2 text-sm flex items-center gap-1.5" data-testid={`read-${n.id}`}>
                    <BookOpen className="w-4 h-4" /> {t.notes.read}
                  </button>
                  <button onClick={() => downloadPdf(n)} className="btn-primary py-2 text-sm flex items-center gap-1.5" data-testid={`pdf-${n.id}`}>
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4" onClick={() => setActive(null)}>
          <div className="card-soft max-w-2xl w-full p-8 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()} data-testid="note-modal">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">{active.subject} · {active.education_level}</div>
                <h2 className="mt-2 font-display text-2xl md:text-3xl font-black">{active.title}</h2>
              </div>
              <button onClick={() => setActive(null)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5"/></button>
            </div>
            <div className="prose-edu mt-6 text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">{active.content}</div>
            <button onClick={() => downloadPdf(active)} className="btn-primary mt-6 inline-flex items-center gap-2"><Download className="w-4 h-4"/> {t.notes.download}</button>
          </div>
        </div>
      )}
    </div>
  );
}
