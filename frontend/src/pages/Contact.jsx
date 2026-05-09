import React, { useState } from "react";
import axios from "axios";
import { useApp } from "../contexts/AppContext";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const { t, API } = useApp();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success(t.contact.sent);
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Failed to send");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Contact</div>
        <h1 className="font-display text-4xl md:text-6xl font-black mt-2">{t.contact.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">{t.contact.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            { Icon: Mail, label: "Email", value: "hello@edubuddy.ai" },
            { Icon: MessageSquare, label: "Support", value: "support@edubuddy.ai" },
            { Icon: MapPin, label: "Based in", value: "India" },
          ].map((c, i) => (
            <div key={i} className="card-soft p-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-blue text-white grid place-items-center"><c.Icon className="w-5 h-5" strokeWidth={2.5}/></div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mt-3">{c.label}</div>
              <div className="font-display font-bold mt-1">{c.value}</div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="card-soft p-8 grid grid-cols-1 md:grid-cols-2 gap-5" data-testid="contact-form">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.contact.name}</label>
            <input data-testid="contact-name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.contact.email}</label>
            <input data-testid="contact-email" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.contact.message}</label>
            <textarea data-testid="contact-message" required rows={6} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
              className="mt-2 w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 px-5 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500" />
          </div>
          <button data-testid="contact-submit" disabled={busy} type="submit" className="btn-primary inline-flex items-center gap-2 w-fit">
            <Send className="w-4 h-4"/> {busy ? "..." : t.contact.send}
          </button>
        </form>
      </div>
    </div>
  );
}
