import React from "react";
import { Link } from "react-router-dom";
import useReveal from "../hooks/useReveal";
import {
  Linkedin, Github, Instagram, Mail, Youtube, Twitter,
  Sparkles, ArrowRight, Quote, Target, Eye, Compass,
  Brain, Code2, Lightbulb, Rocket, MessageSquare, Globe2,
  BookOpen, Users, GraduationCap, Heart, Zap,
} from "lucide-react";

const FOUNDER_IMG =
  "https://customer-assets.emergentagent.com/job_study-buddy-1113/artifacts/z3xc2n82_1DC6EA82-5B2E-4E10-82E4-7F8E0E4D8FE6.PNG";

const TIMELINE = [
  { Icon: Code2, title: "Engineering Mindset", text: "Strong technical foundation in software engineering — building real products students actually use.", grad: "from-indigo-500 to-cyan-500" },
  { Icon: Brain, title: "AI Enthusiast", text: "Deep curiosity for how AI can change the way students learn, ask, and grow.", grad: "from-fuchsia-500 to-pink-500" },
  { Icon: Lightbulb, title: "Educator at Heart", text: "Obsessed with solving the real, everyday struggles students face with doubts.", grad: "from-orange-500 to-amber-500" },
  { Icon: Rocket, title: "Startup Vision", text: "Building EduBuddy AI as the future of multilingual, AI-powered education.", grad: "from-violet-500 to-cyan-500" },
];

const WHY = [
  { Icon: MessageSquare, title: "Doubts pile up", text: "In one school day, students collect doubts they never get to ask. EduBuddy answers them — instantly." },
  { Icon: Globe2, title: "Language is a wall", text: "Many students think clearly in Hindi or Gujarati. English-only learning slows them down. We removed that wall." },
  { Icon: BookOpen, title: "Quality should be equal", text: "A student in a small town deserves the same explanation a student in a metro gets. AI makes that real." },
  { Icon: Users, title: "Confidence > marks", text: "When students ask freely, they grow faster. EduBuddy is built around safe, judgment-free learning." },
];

const SOCIALS = [
  { Icon: Linkedin, label: "LinkedIn", handle: "@wakardabre", color: "from-sky-500 to-indigo-500", glow: "shadow-sky-500/40" },
  { Icon: Github, label: "GitHub", handle: "@wakardabre", color: "from-slate-700 to-slate-900", glow: "shadow-slate-700/40" },
  { Icon: Instagram, label: "Instagram", handle: "@edubuddy.ai", color: "from-pink-500 via-rose-500 to-orange-500", glow: "shadow-pink-500/40" },
  { Icon: Mail, label: "Email", handle: "wakar@edubuddy.ai", color: "from-fuchsia-500 to-violet-500", glow: "shadow-fuchsia-500/40" },
  { Icon: Youtube, label: "YouTube", handle: "Coming soon", color: "from-red-500 to-rose-600", glow: "shadow-red-500/40" },
  { Icon: Twitter, label: "X / Twitter", handle: "@edubuddy_ai", color: "from-cyan-500 to-blue-600", glow: "shadow-cyan-500/40" },
];

function RevealSection({ children, className = "", as: Tag = "section" }) {
  const r = useReveal();
  return (
    <Tag ref={r.ref} className={`${r.className} ${className}`}>
      {children}
    </Tag>
  );
}

export default function Founder() {
  return (
    <div className="pt-16 overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative">
        {/* Animated background blobs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="blob-float absolute -top-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-indigo-400 via-fuchsia-400 to-pink-400 dark:from-indigo-700 dark:via-fuchsia-700 dark:to-pink-700 opacity-40 dark:opacity-30 blur-[100px]" />
          <div className="blob-float absolute top-20 right-0 w-[26rem] h-[26rem] rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-400 dark:from-cyan-700 dark:via-sky-700 dark:to-violet-700 opacity-50 dark:opacity-25 blur-[100px]" style={{ animationDelay: "2s" }} />
          <div className="blob-float absolute bottom-0 left-1/3 w-[20rem] h-[20rem] rounded-full bg-gradient-to-br from-orange-300 via-amber-300 to-pink-300 dark:from-orange-700 dark:via-amber-700 dark:to-pink-700 opacity-40 dark:opacity-20 blur-[100px]" style={{ animationDelay: "4s" }} />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-12 sm:pt-16 pb-20 md:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Photo */}
          <div className="lg:col-span-5 order-1 lg:order-1 fade-up">
            <div className="relative mx-auto max-w-sm sm:max-w-md">
              <div className="relative glow-ring rounded-[2rem] p-1.5 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-500 shadow-2xl shadow-fuchsia-500/30">
                <div className="relative rounded-[1.75rem] overflow-hidden bg-white dark:bg-slate-900">
                  <img
                    src={FOUNDER_IMG}
                    alt="Wakar Dabre — Founder of EduBuddy AI"
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-105"
                    data-testid="founder-photo"
                  />
                  {/* shimmer overlay on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/10" />
                </div>
              </div>
              {/* floating chips */}
              <div className="absolute -bottom-4 left-4 sm:-left-6 glass rounded-full px-4 py-2 shadow-xl shadow-fuchsia-500/20 flex items-center gap-2 text-xs sm:text-sm font-display font-bold">
                <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                <span>Built with love</span>
              </div>
              <div className="absolute -top-3 right-2 sm:-right-4 glass rounded-full px-4 py-2 shadow-xl shadow-cyan-500/20 flex items-center gap-2 text-xs sm:text-sm font-display font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Building EduBuddy</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 order-2 lg:order-2 fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/60 backdrop-blur border border-fuchsia-200/60 dark:border-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300 text-xs sm:text-sm font-bold uppercase tracking-widest" data-testid="hero-eyebrow">
              <Sparkles className="w-4 h-4" strokeWidth={2.5} /> Meet the Founder
            </div>

            <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1] break-words">
              <span className="text-gradient-aurora">Wakar Dabre</span>
            </h1>

            <div className="mt-3 text-lg sm:text-xl md:text-2xl font-display font-semibold text-slate-700 dark:text-slate-200">
              Founder of EduBuddy AI
            </div>

            <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              <span className="italic">"Building smart AI-powered education for future students."</span>
            </p>

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                to="/"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-orange-500 hover:-translate-y-0.5 shadow-xl shadow-fuchsia-500/30 transition-all"
                data-testid="explore-platform-btn"
              >
                <Zap className="w-4 h-4" strokeWidth={2.5} /> Explore Platform
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold bg-white/80 dark:bg-slate-900/60 backdrop-blur border-2 border-slate-200 dark:border-slate-700 hover:border-fuchsia-400 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition-all"
                data-testid="contact-founder-btn"
              >
                <Mail className="w-4 h-4" strokeWidth={2.5} /> Contact Founder
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4 max-w-md">
              {[
                { v: "3", l: "Languages", g: "from-indigo-500 to-cyan-500" },
                { v: "13+", l: "Subjects", g: "from-fuchsia-500 to-pink-500" },
                { v: "∞", l: "Curiosity", g: "from-orange-500 to-amber-500" },
              ].map((s, i) => (
                <div key={i} className="glass rounded-2xl px-3 sm:px-4 py-3" data-testid={`founder-stat-${i}`}>
                  <div className={`font-display text-2xl sm:text-3xl font-black bg-gradient-to-r ${s.g} bg-clip-text text-transparent`}>
                    {s.v}
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <RevealSection className="py-20 md:py-28 bg-white dark:bg-slate-950 relative">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">About the Founder</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="text-gradient-aurora">A simple idea,</span> a bigger mission.
          </h2>
          <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300" data-testid="founder-bio">
            <p>Hi, I'm <span className="font-semibold text-slate-900 dark:text-white">Wakar Dabre</span>, founder of EduBuddy AI.</p>
            <p>I created this platform with a vision to help students learn easily, clear doubts confidently, and access quality education in multiple languages — including English, Hindi, and Gujarati.</p>
            <p>EduBuddy AI is designed to make learning simple, interactive, and available for every student — from school to college level — using modern AI technology.</p>
          </div>
        </div>
      </RevealSection>

      {/* ===== MISSION / VISION / GOAL ===== */}
      <RevealSection className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-fuchsia-50/40 to-white dark:from-slate-950 dark:via-fuchsia-950/20 dark:to-slate-950" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">What drives us</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
              Mission · <span className="text-gradient-aurora">Vision</span> · Goal
            </h2>
          </div>
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {[
              { Icon: Target, label: "Mission", text: "Make quality education accessible through AI.", grad: "from-indigo-500 via-fuchsia-500 to-pink-500" },
              { Icon: Eye, label: "Vision", text: "Help students learn without fear and grow with confidence.", grad: "from-cyan-500 via-violet-500 to-fuchsia-500" },
              { Icon: Compass, label: "Goal", text: "Build a scalable AI education ecosystem for future learners.", grad: "from-orange-500 via-pink-500 to-violet-500" },
            ].map((c, i) => (
              <div key={i} className="group relative" data-testid={`founder-pillar-${i}`}>
                <div className={`absolute -inset-1 bg-gradient-to-br ${c.grad} rounded-3xl blur-2xl opacity-25 group-hover:opacity-60 transition-opacity duration-500`} />
                <div className="relative card-soft p-7 sm:p-9 h-full hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} grid place-items-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                    <c.Icon className="w-7 h-7" strokeWidth={2.5} />
                  </div>
                  <div className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{c.label}</div>
                  <p className="mt-2 font-display text-lg sm:text-xl md:text-2xl font-bold leading-snug">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ===== TIMELINE ===== */}
      <RevealSection className="py-20 md:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">Background</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Engineer. Educator. <span className="text-gradient-aurora">Builder.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
            A blend of technical depth and a genuine love for teaching — that's what powers EduBuddy AI.
          </p>

          <div className="mt-12 md:mt-14 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-300 via-fuchsia-300 to-orange-300 dark:from-indigo-800 dark:via-fuchsia-800 dark:to-orange-800" />
            <div className="space-y-6 md:space-y-14">
              {TIMELINE.map((tl, i) => (
                <div key={i} className={`md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`} data-testid={`timeline-${i}`}>
                  <div className={`card-soft p-6 sm:p-7 hover:-translate-y-1 transition-transform ${i % 2 === 1 ? "md:text-right" : ""}`}>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tl.grad} grid place-items-center text-white shadow-lg ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                      <tl.Icon className="w-6 h-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-4 font-display text-lg sm:text-xl font-bold">{tl.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">{tl.text}</p>
                  </div>
                  <div className="hidden md:flex items-center justify-center">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${tl.grad} ring-8 ring-white dark:ring-slate-950 shadow-xl`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ===== WHY ===== */}
      <RevealSection className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950" />
        <div className="absolute -z-10 top-20 right-10 w-64 h-64 rounded-full bg-gradient-to-br from-cyan-300 to-violet-300 dark:from-cyan-900 dark:to-violet-900 opacity-30 blur-3xl blob-float" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">Why EduBuddy AI?</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Solving the everyday struggles of <span className="text-gradient-aurora">every student.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {WHY.map((w, i) => (
              <div key={i} className="card-soft p-6 sm:p-7 group hover:-translate-y-1 transition-all" data-testid={`why-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-100 via-fuchsia-100 to-orange-100 dark:from-indigo-500/15 dark:via-fuchsia-500/15 dark:to-orange-500/15 grid place-items-center text-fuchsia-600 dark:text-fuchsia-300 group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <w.Icon className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold">{w.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{w.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ===== SOCIAL ===== */}
      <RevealSection className="py-20 md:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">Connect</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Reach out, <span className="text-gradient-aurora">anytime.</span>
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {SOCIALS.map((s, i) => (
              <a
                key={i}
                href="#"
                className={`group relative card-soft p-5 sm:p-6 overflow-hidden hover:-translate-y-1 hover:${s.glow} hover:shadow-2xl transition-all`}
                data-testid={`founder-social-${i}`}
              >
                <div className={`absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${s.color}`} />
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <s.Icon className="w-6 h-6" strokeWidth={2.5} />
                </div>
                <div className="mt-4 font-display font-bold group-hover:text-white transition-colors">{s.label}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate group-hover:text-white/90 transition-colors">{s.handle}</div>
              </a>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ===== QUOTE ===== */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-orange-500" />
          <div className="blob-float absolute -top-20 -left-20 w-[28rem] h-[28rem] rounded-full bg-cyan-300/30 blur-3xl" />
          <div className="blob-float absolute -bottom-20 -right-20 w-[28rem] h-[28rem] rounded-full bg-pink-300/30 blur-3xl" style={{ animationDelay: "3s" }} />
          {/* dot grid */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-5 sm:px-8 md:px-12 text-center text-white">
          <Quote className="w-12 sm:w-14 h-12 sm:h-14 mx-auto opacity-80" strokeWidth={2} />
          <blockquote className="mt-6 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" data-testid="founder-quote">
            "Every student deserves the confidence to ask questions and learn without fear."
          </blockquote>
          <div className="mt-8 inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/40 shadow-xl">
              <img src={FOUNDER_IMG} alt="Wakar Dabre" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <div className="font-display font-bold">Wakar Dabre</div>
              <div className="text-xs sm:text-sm text-white/80">Founder, EduBuddy AI</div>
            </div>
          </div>
          <div className="mt-10">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-fuchsia-700 font-semibold hover:bg-fuchsia-50 hover:-translate-y-0.5 transition-all shadow-2xl"
              data-testid="founder-cta-signup"
            >
              <GraduationCap className="w-5 h-5" strokeWidth={2.5} /> Join EduBuddy Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
