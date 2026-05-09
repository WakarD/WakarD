import React from "react";
import { useApp } from "../contexts/AppContext";
import { Linkedin, Twitter, Mail, GraduationCap, Quote } from "lucide-react";

export default function Founder() {
  const { t } = useApp();
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50/40 via-white to-white dark:from-blue-950/20 dark:via-slate-950 dark:to-slate-950">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">EduBuddy</div>
        <h1 className="font-display text-4xl md:text-6xl font-black mt-2">{t.founder.title}</h1>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-300 to-cyan-200 rounded-[2.5rem] blur-2xl opacity-50 dark:opacity-20" />
              <div className="relative card-soft p-2 rounded-[2rem]">
                <div className="aspect-square rounded-[1.5rem] bg-gradient-to-br from-blue-500 to-cyan-500 grid place-items-center text-white">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-white/20 backdrop-blur grid place-items-center text-7xl font-display font-black">W</div>
                    <div className="mt-6 font-display text-3xl font-black">{t.founder.name}</div>
                    <div className="text-blue-100 mt-1">{t.founder.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/50 text-blue-700 dark:text-blue-300 text-sm font-semibold">
              <GraduationCap className="w-4 h-4" strokeWidth={2.5}/> Founder Story
            </div>
            <h2 className="mt-5 font-display text-3xl md:text-4xl font-black">{t.founder.name}</h2>
            <p className="mt-5 text-lg text-slate-700 dark:text-slate-300 leading-relaxed" data-testid="founder-bio">
              {t.founder.bio}
            </p>

            <div className="mt-8 card-soft p-6 border-l-4 border-blue-500 bg-blue-50/50 dark:bg-blue-500/5">
              <Quote className="w-8 h-8 text-blue-400" strokeWidth={2.5}/>
              <div className="mt-2 font-display text-xl font-semibold italic text-slate-800 dark:text-slate-100">
                "{t.founder.quote}"
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {[Linkedin, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-slate-700 grid place-items-center hover:border-blue-500 hover:text-blue-600 transition" data-testid={`founder-social-${i}`}>
                  <Icon className="w-5 h-5" strokeWidth={2.5}/>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { title: "Vision", text: "Make quality education accessible to every student in their own language." },
            { title: "Mission", text: "Help students clear doubts confidently with AI-powered, step-by-step learning." },
            { title: "Values", text: "Empathy, simplicity, and unwavering belief in every student's potential." },
          ].map((c, i) => (
            <div key={i} className="card-soft p-7" data-testid={`founder-pillar-${i}`}>
              <div className="font-display text-2xl font-black text-gradient-blue">{c.title}</div>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
