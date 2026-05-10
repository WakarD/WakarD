import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import {
  Linkedin, Twitter, Mail, Github, Instagram, Youtube,
  GraduationCap, Quote, Sparkles, ArrowRight, MessageSquare,
  Code2, Brain, Lightbulb, Rocket, Globe2, BookOpen, Users,
  Target, Eye, Compass,
} from "lucide-react";

const FOUNDER_IMG = "https://customer-assets.emergentagent.com/job_study-buddy-1113/artifacts/z3xc2n82_1DC6EA82-5B2E-4E10-82E4-7F8E0E4D8FE6.PNG";

const GALLERY = [
  { url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "Building EduBuddy" },
  { url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "Students first" },
  { url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "AI for learning" },
  { url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "Workspace" },
  { url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "Learning everywhere" },
  { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=srgb&fm=jpg&q=85&w=600", caption: "Team mindset" },
];

const TIMELINE = [
  { Icon: Code2, title: "Engineering Mindset", text: "Strong technical foundation in software engineering, building products from the ground up." },
  { Icon: Brain, title: "AI Enthusiast", text: "Deep curiosity for artificial intelligence and how it can transform classrooms." },
  { Icon: Lightbulb, title: "Educator at Heart", text: "Passionate about solving the real, everyday struggles students face with doubts." },
  { Icon: Rocket, title: "Startup Vision", text: "Building EduBuddy AI as the future of multilingual, AI-powered education." },
];

const WHY = [
  { Icon: MessageSquare, title: "Doubts pile up fast", text: "In a single school day, students collect doubts they never get to ask. EduBuddy answers all of them, instantly." },
  { Icon: Globe2, title: "Language is a barrier", text: "Many students think clearly in Hindi or Gujarati. Forcing English-only learning slows them down." },
  { Icon: BookOpen, title: "Quality is unequal", text: "A student in a small town deserves the same explanation a student in a metro gets — AI makes that real." },
  { Icon: Users, title: "Confidence > Marks", text: "When students can ask freely, they grow faster. EduBuddy is built around safe, judgment-free learning." },
];

const SOCIALS = [
  { Icon: Linkedin, label: "LinkedIn", handle: "@wakar", color: "from-sky-500 to-blue-600" },
  { Icon: Github, label: "GitHub", handle: "@wakar", color: "from-slate-700 to-slate-900" },
  { Icon: Instagram, label: "Instagram", handle: "@edubuddy.ai", color: "from-pink-500 via-rose-500 to-orange-500" },
  { Icon: Mail, label: "Email", handle: "wakar@edubuddy.ai", color: "from-blue-500 to-cyan-500" },
  { Icon: Youtube, label: "YouTube", handle: "Coming soon", color: "from-red-500 to-rose-600" },
  { Icon: Twitter, label: "X / Twitter", handle: "@edubuddy_ai", color: "from-slate-800 to-black" },
];

export default function Founder() {
  const { t } = useApp();
  return (
    <div className="pt-16 overflow-hidden">
      {/* === HERO === */}
      <section className="relative">
        {/* Floating gradient background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-10 -left-20 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-300 via-violet-300 to-purple-300 dark:from-blue-900/40 dark:via-violet-900/30 dark:to-purple-900/30 blur-3xl opacity-50 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-cyan-200 via-blue-200 to-violet-200 dark:from-cyan-900/30 dark:via-blue-900/20 dark:to-violet-900/30 blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Photo */}
          <div className="lg:col-span-5 fade-up">
            <div className="relative mx-auto max-w-md">
              {/* Glowing animated border */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 opacity-70 blur-xl animate-pulse" />
              <div className="relative rounded-[2rem] p-1 bg-gradient-to-br from-blue-500 via-violet-500 to-purple-500 shadow-2xl shadow-blue-500/30">
                <div className="rounded-[1.75rem] overflow-hidden bg-white dark:bg-slate-900">
                  <img
                    src={FOUNDER_IMG}
                    alt="Wakar — Founder of EduBuddy AI"
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-105"
                    data-testid="founder-photo"
                  />
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-5 py-3 shadow-xl shadow-blue-500/20 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-display font-bold">Building EduBuddy</span>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 via-violet-100 to-purple-100 dark:from-blue-500/10 dark:via-violet-500/10 dark:to-purple-500/10 border border-violet-200/50 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-semibold">
              <Sparkles className="w-4 h-4" strokeWidth={2.5} /> Meet the Founder
            </div>
            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">Wakar</span>
            </h1>
            <div className="mt-3 text-xl md:text-2xl font-display font-semibold text-slate-700 dark:text-slate-200">
              Founder of EduBuddy AI
            </div>
            <p className="mt-5 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              <span className="italic">"Building AI-powered education for every student."</span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 hover:-translate-y-0.5 shadow-lg shadow-violet-500/30 transition-all" data-testid="contact-founder-btn">
                <Mail className="w-4 h-4" strokeWidth={2.5} /> Contact Founder
              </Link>
              <Link to="/" className="btn-secondary inline-flex items-center gap-2" data-testid="explore-platform-btn">
                Explore Platform <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { v: "3", l: "Languages" },
                { v: "13+", l: "Subjects" },
                { v: "∞", l: "Curiosity" },
              ].map((s, i) => (
                <div key={i} className="glass rounded-2xl px-4 py-3" data-testid={`founder-stat-${i}`}>
                  <div className="font-display text-2xl font-black bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">{s.v}</div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === ABOUT === */}
      <section className="py-20 md:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">About the Founder</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight">A simple idea, a bigger mission.</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700 dark:text-slate-300" data-testid="founder-bio">
            <p>Hi, I'm <span className="font-semibold text-slate-900 dark:text-white">Wakar</span>, the founder of EduBuddy AI.</p>
            <p>I created this platform with the vision of making education simple, modern, and accessible for every student. Many students struggle to clear doubts quickly — especially in regional languages. EduBuddy AI is designed to solve that problem using AI-powered learning in English, Hindi, and Gujarati.</p>
            <p>My mission is to build a smart educational platform where students can learn confidently, ask questions freely, and improve their skills — from school level all the way to college graduation.</p>
          </div>
        </div>
      </section>

      {/* === MISSION / VISION / GOAL === */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">What drives us</div>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight">Mission · Vision · Goal</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { Icon: Target, label: "Mission", text: "Make quality education accessible through AI.", grad: "from-blue-500 to-cyan-500" },
              { Icon: Eye, label: "Vision", text: "Help students learn without fear and grow with confidence.", grad: "from-violet-500 to-purple-500" },
              { Icon: Compass, label: "Goal", text: "Build a scalable AI education ecosystem for future learners.", grad: "from-fuchsia-500 to-pink-500" },
            ].map((c, i) => (
              <div key={i} className="group relative" data-testid={`founder-pillar-${i}`}>
                <div className={`absolute -inset-1 bg-gradient-to-br ${c.grad} rounded-3xl blur-2xl opacity-25 group-hover:opacity-50 transition-opacity`} />
                <div className="relative card-soft p-8 md:p-10 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} grid place-items-center text-white shadow-lg`}>
                    <c.Icon className="w-7 h-7" strokeWidth={2.5} />
                  </div>
                  <div className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{c.label}</div>
                  <p className="mt-2 font-display text-xl md:text-2xl font-bold leading-snug">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === TECHNICAL BACKGROUND TIMELINE === */}
      <section className="py-20 md:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Background</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight">Engineer. Educator. Builder.</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">A blend of technical depth and a genuine love for teaching — that's what powers EduBuddy AI.</p>

          <div className="mt-14 relative">
            {/* Vertical line on desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-300 via-violet-300 to-purple-300 dark:from-blue-900 dark:via-violet-900 dark:to-purple-900" />
            <div className="space-y-8 md:space-y-16">
              {TIMELINE.map((tl, i) => (
                <div key={i} className={`md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`} data-testid={`timeline-${i}`}>
                  <div className={`card-soft p-7 ${i % 2 === 1 ? "md:text-right" : ""}`}>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-purple-500 grid place-items-center text-white shadow-lg ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                      <tl.Icon className="w-6 h-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold">{tl.title}</h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">{tl.text}</p>
                  </div>
                  <div className="hidden md:flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 ring-8 ring-white dark:ring-slate-950 shadow-lg shadow-violet-500/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === WHY THIS PLATFORM === */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Why EduBuddy AI?</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight max-w-3xl">Solving the everyday struggles of every student.</h2>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
            {WHY.map((w, i) => (
              <div key={i} className="card-soft p-7 group hover:-translate-y-1 transition-all" data-testid={`why-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-100 via-violet-100 to-purple-100 dark:from-blue-500/10 dark:via-violet-500/10 dark:to-purple-500/10 grid place-items-center text-violet-600 dark:text-violet-300 group-hover:scale-110 transition-transform">
                    <w.Icon className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">{w.title}</h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">{w.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === GALLERY === */}
      <section className="py-20 md:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Behind the scenes</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight">Inside the journey.</h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map((g, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-3xl ${i % 4 === 0 ? "md:row-span-2 md:aspect-[3/4]" : "aspect-square"}`} data-testid={`gallery-${i}`}>
                <img src={g.url} alt={g.caption} loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="font-display font-bold text-lg">{g.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SOCIAL & CONTACT === */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Connect</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black tracking-tight">Reach out, anytime.</h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-5">
            {SOCIALS.map((s, i) => (
              <a key={i} href="#" className="group card-soft p-6 hover:-translate-y-1 transition-all" data-testid={`founder-social-${i}`}>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <s.Icon className="w-6 h-6" strokeWidth={2.5} />
                </div>
                <div className="mt-4 font-display font-bold">{s.label}</div>
                <div className="text-sm text-slate-500 mt-0.5 truncate">{s.handle}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* === INSPIRATIONAL QUOTE === */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-600 to-purple-700" />
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl animate-pulse" />
        </div>
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center text-white">
          <Quote className="w-14 h-14 mx-auto opacity-70" strokeWidth={2} />
          <blockquote className="mt-6 font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" data-testid="founder-quote">
            "Education becomes powerful when every student has the confidence to ask questions."
          </blockquote>
          <div className="mt-8 inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur grid place-items-center font-display font-black">W</div>
            <div className="text-left">
              <div className="font-display font-bold">Wakar</div>
              <div className="text-sm text-blue-100">Founder, EduBuddy AI</div>
            </div>
          </div>
          <div className="mt-10">
            <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-violet-700 font-semibold hover:bg-blue-50 hover:-translate-y-0.5 transition-all shadow-2xl" data-testid="founder-cta-signup">
              <GraduationCap className="w-5 h-5" strokeWidth={2.5} /> Join EduBuddy Free
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
