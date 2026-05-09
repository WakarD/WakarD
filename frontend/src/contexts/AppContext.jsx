import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import { TRANSLATIONS } from "../lib/i18n";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem("edubuddy_lang") || "en");
  const [theme, setTheme] = useState(() => localStorage.getItem("edubuddy_theme") || "light");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("edubuddy_token") || null);
  const [loading, setLoading] = useState(true);

  // Theme handling
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("edubuddy_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("edubuddy_lang", lang);
  }, [lang]);

  // Hydrate user from token
  useEffect(() => {
    const fetchMe = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const r = await axios.get(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
        setUser(r.data.user);
      } catch (e) {
        localStorage.removeItem("edubuddy_token");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, [token]);

  const login = useCallback(async (email, password) => {
    const r = await axios.post(`${API}/auth/login`, { email, password });
    localStorage.setItem("edubuddy_token", r.data.token);
    setToken(r.data.token);
    setUser(r.data.user);
    return r.data.user;
  }, []);

  const signup = useCallback(async (payload) => {
    const r = await axios.post(`${API}/auth/signup`, payload);
    localStorage.setItem("edubuddy_token", r.data.token);
    setToken(r.data.token);
    setUser(r.data.user);
    return r.data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("edubuddy_token");
    setToken(null);
    setUser(null);
  }, []);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const value = {
    lang, setLang,
    theme, setTheme,
    user, token, login, signup, logout, loading,
    t, API,
    authHeaders: token ? { Authorization: `Bearer ${token}` } : {},
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};
