import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import { Sun, Moon, Globe, Menu, X, GraduationCap, LogOut } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";

const LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "gu", label: "ગુજરાતી" },
];

export default function Navbar() {
  const { t, lang, setLang, theme, setTheme, user, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/chatbot", label: t.nav.chatbot },
    { to: "/notes", label: t.nav.notes },
    { to: "/quiz", label: t.nav.quiz },
    { to: "/founder", label: t.nav.founder },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl" data-testid="brand-link">
          <span className="w-9 h-9 rounded-2xl bg-gradient-blue flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            <GraduationCap className="w-5 h-5" strokeWidth={2.5} />
          </span>
          <span className="text-gradient-blue">EduBuddy AI</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActive ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300" : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300"
                }`
              }
              data-testid={`nav-${l.to.replace("/", "") || "home"}`}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Lang */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 px-3 py-2 min-w-[44px] min-h-[44px] rounded-full text-sm font-semibold border border-slate-200 dark:border-slate-700 hover:border-blue-300 transition-colors" data-testid="lang-switcher">
                <Globe className="w-4 h-4" strokeWidth={2.5} />
                <span>{LANGS.find(l => l.code === lang)?.label}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-testid="lang-menu">
              {LANGS.map(l => (
                <DropdownMenuItem key={l.code} onClick={() => setLang(l.code)} data-testid={`lang-${l.code}`}>
                  {l.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 min-w-[44px] min-h-[44px] grid place-items-center rounded-full border border-slate-200 dark:border-slate-700 hover:border-blue-300 transition-colors"
            data-testid="theme-toggle"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" strokeWidth={2.5} /> : <Moon className="w-4 h-4" strokeWidth={2.5} />}
          </button>

          {/* Auth */}
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Button onClick={() => navigate("/dashboard")} className="rounded-full bg-blue-600 hover:bg-blue-700 text-white" data-testid="dashboard-btn">
                {t.nav.dashboard}
              </Button>
              <button onClick={logout} className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:border-red-300" data-testid="logout-btn">
                <LogOut className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login" className="text-sm font-semibold px-4 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" data-testid="login-link">{t.nav.login}</Link>
              <Link to="/signup" className="btn-primary text-sm py-2" data-testid="signup-link">{t.nav.signup}</Link>
            </div>
          )}

          <button onClick={() => setOpen(!open)} className="lg:hidden p-3 min-w-[44px] min-h-[44px] grid place-items-center rounded-full border border-slate-200 dark:border-slate-700" data-testid="mobile-menu-btn">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200/50 dark:border-slate-800/50 px-4 py-4 space-y-1 bg-white dark:bg-slate-950" data-testid="mobile-menu">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={({ isActive }) => `block px-4 py-3 rounded-2xl text-sm font-semibold ${isActive ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10" : "text-slate-700 dark:text-slate-200"}`}>
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-sm font-semibold bg-blue-600 text-white text-center">{t.nav.dashboard}</NavLink>
              <button onClick={() => { logout(); setOpen(false); }} className="block w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold text-red-600">{t.nav.logout}</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-sm font-semibold">{t.nav.login}</Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-sm font-semibold bg-blue-600 text-white text-center">{t.nav.signup}</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
