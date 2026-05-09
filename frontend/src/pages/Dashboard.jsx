import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, Link } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import { TrendingUp, BookOpen, MessageSquare, Flame, Trophy, Target, Sparkles } from "lucide-react";

export default function Dashboard() {
  const { t, user, API, authHeaders, loading } = useApp();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!user) return;
    axios.get(`${API}/dashboard`, { headers: authHeaders }).then(r => setData(r.data));
  }, [user, API, authHeaders]);

  if (loading) return <div className="pt-32 text-center text-slate-500">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!data) return <div className="pt-32 text-center text-slate-500">Loading…</div>;

  const stats = [
    { label: t.dashboard.quizzes, value: data.stats.total_quizzes, icon: Trophy, color: "from-blue-500 to-cyan-500" },
    { label: t.dashboard.avg, value: `${data.stats.avg_score}%`, icon: TrendingUp, color: "from-emerald-500 to-teal-500" },
    { label: t.dashboard.chats, value: data.stats.chats, icon: MessageSquare, color: "from-purple-500 to-fuchsia-500" },
    { label: t.dashboard.streak, value: `${data.stats.streak}🔥`, icon: Flame, color: "from-amber-500 to-orange-500" },
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">{t.dashboard.welcome}</div>
            <h1 className="font-display text-3xl md:text-5xl font-black mt-2">{user.name} 👋</h1>
            <div className="text-slate-500 mt-1">{user.education_level}</div>
          </div>
          <Link to="/chatbot" className="btn-primary inline-flex items-center gap-2"><Sparkles className="w-4 h-4"/> Ask AI</Link>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="card-soft p-6" data-testid={`stat-${i}`}>
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center text-white`}>
                <s.icon className="w-5 h-5" strokeWidth={2.5}/>
              </div>
              <div className="font-display text-3xl font-black mt-3">{s.value}</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="card-soft p-6 lg:col-span-2" data-testid="recent-attempts">
            <h3 className="font-display text-xl font-bold flex items-center gap-2"><Trophy className="w-5 h-5 text-blue-500"/> {t.dashboard.recent}</h3>
            {data.recent_attempts.length === 0 ? (
              <div className="mt-6 text-slate-500 text-sm">{t.dashboard.noQuizzes}</div>
            ) : (
              <div className="mt-4 space-y-3">
                {data.recent_attempts.map((a, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                    <div>
                      <div className="font-semibold">{a.quiz_title}</div>
                      <div className="text-xs text-slate-500">{a.subject}</div>
                    </div>
                    <div className={`font-display font-black text-lg ${a.percentage >= 80 ? "text-emerald-600" : a.percentage >= 60 ? "text-amber-600" : "text-red-600"}`}>{a.percentage}%</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="card-soft p-6" data-testid="weak-subjects">
              <h3 className="font-display text-lg font-bold flex items-center gap-2"><Target className="w-5 h-5 text-red-500"/> {t.dashboard.weak}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.weak_subjects.length === 0 ? <span className="text-sm text-slate-500">—</span> :
                  data.weak_subjects.map(s => <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300">{s}</span>)
                }
              </div>
            </div>
            <div className="card-soft p-6" data-testid="strong-subjects">
              <h3 className="font-display text-lg font-bold flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-500"/> {t.dashboard.strong}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.strong_subjects.length === 0 ? <span className="text-sm text-slate-500">—</span> :
                  data.strong_subjects.map(s => <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">{s}</span>)
                }
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-display text-xl font-bold flex items-center gap-2"><BookOpen className="w-5 h-5 text-blue-500"/> {t.dashboard.recommended}</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.recommended_notes.map(n => (
              <Link to="/notes" key={n.id} className="card-soft p-5" data-testid={`rec-${n.id}`}>
                <div className="text-xs font-bold uppercase tracking-widest text-blue-600">{n.subject}</div>
                <div className="mt-1 font-display font-bold">{n.title}</div>
                <div className="mt-2 text-xs text-slate-500 line-clamp-2">{n.content}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
