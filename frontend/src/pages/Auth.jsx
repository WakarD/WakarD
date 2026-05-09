import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import { GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { EDUCATION_LEVELS } from "../lib/i18n";

export default function Auth({ mode = "login" }) {
  const isLogin = mode === "login";
  const { t, login, signup } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", education_level: "STD 10" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await signup(form);
      toast.success("Welcome to EduBuddy AI!");
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 grid place-items-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 px-4">
      <div className="w-full max-w-md card-soft p-8 fade-up" data-testid="auth-card">
        <div className="flex items-center gap-2 font-display font-extrabold text-xl">
          <span className="w-10 h-10 rounded-2xl bg-gradient-blue text-white grid place-items-center"><GraduationCap className="w-5 h-5" strokeWidth={2.5}/></span>
          <span className="text-gradient-blue">EduBuddy AI</span>
        </div>
        <h1 className="mt-6 font-display text-3xl font-black">{isLogin ? t.auth.login : t.auth.signup}</h1>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {!isLogin && (
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.auth.name}</label>
              <input data-testid="signup-name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" />
            </div>
          )}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.auth.email}</label>
            <input data-testid="auth-email" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.auth.password}</label>
            <input data-testid="auth-password" type="password" required minLength={6} value={form.password} onChange={e => setForm({...form, password: e.target.value})}
              className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" />
          </div>
          {!isLogin && (
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.auth.level}</label>
              <select data-testid="signup-level" value={form.education_level} onChange={e => setForm({...form, education_level: e.target.value})}
                className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500">
                {EDUCATION_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          )}
          <button data-testid="auth-submit" disabled={busy} type="submit" className="btn-primary w-full">
            {busy ? "..." : (isLogin ? t.auth.loginAction : t.auth.signupAction)}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          {isLogin ? (
            <>{t.auth.noAccount} <Link to="/signup" className="text-blue-600 font-semibold" data-testid="switch-signup">{t.auth.signupAction}</Link></>
          ) : (
            <>{t.auth.haveAccount} <Link to="/login" className="text-blue-600 font-semibold" data-testid="switch-login">{t.auth.loginAction}</Link></>
          )}
        </div>
      </div>
    </div>
  );
}
