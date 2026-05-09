import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useApp } from "../contexts/AppContext";
import { Send, Mic, Square, Sparkles, Bot, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { SUBJECTS } from "../lib/i18n";

export default function Chatbot() {
  const { t, lang, API, user, authHeaders } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [subject, setSubject] = useState("");
  const [sending, setSending] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg || sending) return;
    setMessages(m => [...m, { role: "user", content: msg }]);
    setInput("");
    setSending(true);
    try {
      const r = await axios.post(`${API}/chat/send`, {
        session_id: sessionId, message: msg, language: lang,
        education_level: user?.education_level, subject: subject || null,
      }, { headers: authHeaders });
      setSessionId(r.data.session_id);
      setMessages(m => [...m, { role: "assistant", content: r.data.reply }]);
    } catch (e) {
      toast.error(e?.response?.data?.detail || "AI error");
    } finally {
      setSending(false);
    }
  };

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => e.data.size > 0 && chunksRef.current.push(e.data);
      mr.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setTranscribing(true);
        try {
          const fd = new FormData();
          fd.append("file", blob, "voice.webm");
          fd.append("language", lang);
          const r = await axios.post(`${API}/voice/transcribe`, fd);
          if (r.data.text) {
            setInput(r.data.text);
            send(r.data.text);
          }
        } catch (e) {
          toast.error("Transcription failed");
        } finally {
          setTranscribing(false);
        }
      };
      mr.start();
      mediaRef.current = mr;
      setRecording(true);
    } catch (e) {
      toast.error("Microphone permission denied");
    }
  };

  const stopRec = () => {
    mediaRef.current?.stop();
    setRecording(false);
  };

  const newChat = () => {
    setMessages([]); setSessionId(null);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-950">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 flex items-center gap-2"><Sparkles className="w-4 h-4"/> Claude Sonnet 4.5</div>
            <h1 className="font-display text-3xl md:text-4xl font-black mt-1">{t.chat.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <select value={subject} onChange={e => setSubject(e.target.value)} data-testid="chat-subject"
              className="rounded-full border-2 border-slate-100 dark:border-slate-700 px-4 py-2 bg-white dark:bg-slate-900 text-sm font-semibold">
              <option value="">{t.chat.subjectAll}</option>
              {SUBJECTS.map(s => <option key={s.key} value={s.key}>{s.key}</option>)}
            </select>
            <button onClick={newChat} className="btn-secondary py-2 text-sm" data-testid="new-chat-btn">{t.chat.new}</button>
          </div>
        </div>

        <div className="card-soft p-4 md:p-6 min-h-[60vh] flex flex-col" data-testid="chat-window">
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {messages.length === 0 && !sending && (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-blue grid place-items-center text-white shadow-lg shadow-blue-500/30">
                  <Bot className="w-8 h-8" strokeWidth={2.5}/>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{t.chat.emptyTitle}</h3>
                <p className="mt-2 text-slate-500 max-w-md mx-auto">{t.chat.emptyDesc}</p>
                <div className="mt-5 flex flex-wrap gap-2 justify-center">
                  {[t.chatPreview.example, "Solve x² - 5x + 6 = 0", "What is photosynthesis?"].map((s, i) => (
                    <button key={i} onClick={() => send(s)} className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm font-semibold hover:bg-blue-100" data-testid={`suggest-${i}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`} data-testid={`msg-${i}`}>
                <div className={`w-9 h-9 rounded-2xl grid place-items-center shrink-0 ${m.role === "user" ? "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200" : "bg-gradient-blue text-white"}`}>
                  {m.role === "user" ? <UserIcon className="w-4 h-4" strokeWidth={2.5}/> : <Bot className="w-4 h-4" strokeWidth={2.5}/>}
                </div>
                <div className={`max-w-[80%] px-5 py-3 rounded-3xl ${m.role === "user" ? "bg-blue-600 text-white rounded-tr-md" : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-md"}`}>
                  <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{m.content}</div>
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex gap-3" data-testid="typing">
                <div className="w-9 h-9 rounded-2xl grid place-items-center bg-gradient-blue text-white"><Bot className="w-4 h-4" strokeWidth={2.5}/></div>
                <div className="px-5 py-3 rounded-3xl bg-slate-100 dark:bg-slate-800">
                  <div className="flex gap-1.5"><span className="typing-dot w-2 h-2 rounded-full bg-blue-500" /><span className="typing-dot w-2 h-2 rounded-full bg-blue-500" /><span className="typing-dot w-2 h-2 rounded-full bg-blue-500" /></div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-4 flex gap-2 items-center">
            <input
              data-testid="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={recording ? t.chat.listening : (transcribing ? "..." : t.chat.placeholder)}
              disabled={sending || recording || transcribing}
              className="flex-1 rounded-full border-2 border-slate-100 dark:border-slate-700 px-6 py-3 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 text-base"
            />
            {!recording ? (
              <button type="button" onClick={startRec} disabled={sending || transcribing}
                className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 grid place-items-center hover:border-blue-500 disabled:opacity-50" data-testid="mic-btn">
                <Mic className="w-5 h-5" strokeWidth={2.5}/>
              </button>
            ) : (
              <button type="button" onClick={stopRec} className="w-12 h-12 rounded-full bg-red-500 text-white grid place-items-center animate-pulse" data-testid="mic-stop-btn">
                <Square className="w-5 h-5" strokeWidth={2.5}/>
              </button>
            )}
            <button type="submit" disabled={sending || !input.trim()}
              className="w-12 h-12 rounded-full bg-blue-600 text-white grid place-items-center hover:bg-blue-700 disabled:opacity-50" data-testid="chat-send">
              <Send className="w-5 h-5" strokeWidth={2.5}/>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
