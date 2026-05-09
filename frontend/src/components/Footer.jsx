import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Twitter, Github, Linkedin, Mail } from "lucide-react";
import { useApp } from "../contexts/AppContext";

export default function Footer() {
  const { t } = useApp();
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display font-extrabold text-xl">
            <span className="w-9 h-9 rounded-2xl bg-gradient-blue flex items-center justify-center text-white">
              <GraduationCap className="w-5 h-5" strokeWidth={2.5} />
            </span>
            <span className="text-gradient-blue">EduBuddy AI</span>
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-md">
            Your AI study companion in English, हिंदी and ગુજરાતી. Built with love by Wakar Dabre.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 grid place-items-center hover:border-blue-300 hover:text-blue-600 transition" data-testid={`social-${i}`}>
                <Icon className="w-4 h-4" strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Learn</h4>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
            <li><Link to="/chatbot">{t.nav.chatbot}</Link></li>
            <li><Link to="/notes">{t.nav.notes}</Link></li>
            <li><Link to="/quiz">{t.nav.quiz}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Company</h4>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
            <li><Link to="/founder">{t.nav.founder}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} EduBuddy AI · Made with care by Wakar Dabre
      </div>
    </footer>
  );
}
