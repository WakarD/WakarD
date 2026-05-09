import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import { SUBJECTS } from "../lib/i18n";
import * as Icons from "lucide-react";
import { ArrowRight, Sparkles, Mic, FileText, BarChart3, Brain, Languages, Star } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

const FEATURE_ICONS = [Brain, Mic, FileText, Sparkles, BarChart3, Languages];

export default function Home() {
  const { t } = useApp();

  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full bg-gradient-to-br from-blue-100 via-cyan-50 to-transparent dark:from-blue-900/20 dark:via-cyan-900/10 blur-3xl opacity-70" />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/50 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 text-sm font-semibold" data-testid="hero-eyebrow">
              <Sparkles className="w-4 h-4" strokeWidth={2.5} /> {t.hero.eyebrow}
            </div>
            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              {t.hero.title}<br />
              <span className="text-gradient-blue">{t.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup" className="btn-primary inline-flex items-center gap-2" data-testid="hero-cta-1">
                {t.hero.cta1} <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
              <Link to="/chatbot" className="btn-secondary" data-testid="hero-cta-2">{t.hero.cta2}</Link>
            </div>
            <div className="mt-10 grid grid-cols-3 max-w-md gap-6">
              {[
                { v: "13+", l: t.hero.stat1 },
                { v: "3", l: t.hero.stat2 },
                { v: "24/7", l: t.hero.stat3 },
              ].map((s, i) => (
                <div key={i} data-testid={`hero-stat-${i}`}>
                  <div className="font-display text-3xl font-black text-blue-600 dark:text-blue-300">{s.v}</div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero illustration card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-300 to-cyan-200 rounded-[2.5rem] blur-2xl opacity-40 dark:opacity-20" />
              <div className="relative card-soft p-6 rounded-[2rem]">
                <img src="https://images.unsplash.com/photo-1758270705172-07b53627dfcb?crop=entropy&cs=srgb&fm=jpg&q=85"
                     alt="Student studying"
                     className="rounded-2xl object-cover w-full h-72" />
                <div className="mt-4 p-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
                  <div className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-widest">EduBuddy</div>
                  <div className="text-sm text-slate-700 dark:text-slate-200">{t.chatPreview.aiPlaceholder}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 md:py-32 bg-white dark:bg-slate-950" id="features">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Features</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">{t.features.title}</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t.features.subtitle}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.features.items.map((f, i) => {
              const Icon = FEATURE_ICONS[i] || Sparkles;
              return (
                <div key={i} className="card-soft p-7 group" data-testid={`feature-${i}`}>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-blue grid place-items-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950" id="subjects">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Subjects</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">{t.subjects.title}</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t.subjects.subtitle}</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SUBJECTS.map((s, i) => {
              const Icon = Icons[s.icon] || Icons.BookOpen;
              return (
                <Link to={`/notes?subject=${encodeURIComponent(s.key)}`} key={s.key}
                      className="card-soft p-6 hover:-translate-y-1 transition-all" data-testid={`subject-${s.key}`}>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center text-white shadow-md`}>
                    <Icon className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <div className="mt-4 font-display font-bold">{s.key}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-3xl md:text-4xl font-black">{t.testimonials.title}</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              { name: "Aarav", level: "STD 10", text: "EduBuddy explained quadratic equations better than my coaching!", rating: 5 },
              { name: "Priya", level: "BCA", text: "I asked my Python doubt in Hindi and got a perfect step-by-step answer.", rating: 5 },
              { name: "Het", level: "STD 8", text: "ગુજરાતીમાં વિજ્ઞાન સમજવું હવે ખૂબ સરળ છે!", rating: 5 },
            ].map((tm, i) => (
              <div key={i} className="card-soft p-7" data-testid={`testimonial-${i}`}>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(tm.rating)].map((_, k) => <Star key={k} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="mt-4 text-slate-700 dark:text-slate-200 leading-relaxed">"{tm.text}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-blue text-white grid place-items-center font-bold">{tm.name[0]}</div>
                  <div>
                    <div className="font-display font-bold text-sm">{tm.name}</div>
                    <div className="text-xs text-slate-500">{tm.level}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950/50">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-3xl md:text-4xl font-black text-center">{t.faq.title}</h2>
          <Accordion type="single" collapsible className="mt-10" data-testid="faq-list">
            {t.faq.items.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="card-soft mb-3 px-6">
                <AccordionTrigger className="font-display font-semibold text-left" data-testid={`faq-q-${i}`}>{f.q}</AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-300">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
