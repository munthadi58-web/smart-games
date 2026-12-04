"use client";

import { FormEvent, useState } from "react";
import { supabase } from "../../lib/supabase/client";

type Props = { language: "en" | "ar"; initialMode: "login" | "signup"; onClose: () => void };
export default function AuthPanel({ language, initialMode, onClose }: Props) {
  const ar = language === "ar";
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(""); setMessage("");
    if (!supabase) { setError(ar ? "إعداد الاتصال بقاعدة البيانات غير مكتمل." : "Database connection is not configured."); return; }
    if (password.length < 8) { setError(ar ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل." : "Password must be at least 8 characters."); return; }
    setBusy(true);
    try {
      if (mode === "signup") {
        const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
        if (cleanUsername.length < 3) throw new Error(ar ? "اسم اللاعب يجب أن يكون 3 أحرف على الأقل (إنجليزي أو أرقام)." : "Username must be at least 3 characters (letters, numbers or underscore).");
        const { data, error: signError } = await supabase.auth.signUp({ email: email.trim(), password });
        if (signError) throw signError;
        if (data.user && data.session) {
          const { error: profileError } = await supabase.from("sg_player_profiles").insert({
            user_id: data.user.id, username: cleanUsername, display_name: username.trim(), preferred_language: language
          });
          if (profileError) throw profileError;
          setMessage(ar ? "تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول." : "Account created successfully. You can now log in.");
        } else {
          setMessage(ar ? "أرسلنا رابط تأكيد إلى بريدك الإلكتروني. أكّد البريد ثم سجّل الدخول." : "A confirmation link was sent to your email. Confirm it, then log in.");
        }
        setMode("login");
      } else {
        const { data, error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (loginError) throw loginError;
        if (data.user) {
          const { data: profile } = await supabase.from("sg_player_profiles").select("user_id").eq("user_id", data.user.id).maybeSingle();
          if (!profile) setMessage(ar ? "تم الدخول. أكمل إعداد اسم اللاعب من صفحة الملف الشخصي لاحقاً." : "Signed in. Complete your player profile setup next.");
          else setMessage(ar ? "تم تسجيل الدخول بنجاح." : "You are signed in successfully.");
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : (ar ? "حدث خطأ، حاول مرة أخرى." : "Something went wrong. Please try again."));
    } finally { setBusy(false); }
  }

  return <div className="auth-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="auth-panel" role="dialog" aria-modal="true" aria-labelledby="auth-title" dir={ar ? "rtl" : "ltr"}>
      <button className="auth-close" onClick={onClose} aria-label={ar ? "إغلاق" : "Close"}>×</button>
      <div className="auth-kicker">SMART<span>GAMES</span></div>
      <h2 id="auth-title">{mode === "signup" ? (ar ? "أنشئ حساب لاعب" : "CREATE PLAYER ACCOUNT") : (ar ? "مرحباً بعودتك" : "WELCOME BACK")}</h2>
      <p>{ar ? "احفظ نتائجك ونافس اللاعبين حول العالم." : "Save your scores and compete with players worldwide."}</p>
      <form onSubmit={submit}>
        {mode === "signup" && <label>{ar ? "اسم اللاعب" : "PLAYER NAME"}<input required minLength={3} maxLength={24} value={username} onChange={e=>setUsername(e.target.value)} placeholder="player_one" autoComplete="username" /></label>}
        <label>{ar ? "البريد الإلكتروني" : "EMAIL"}<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" /></label>
        <label>{ar ? "كلمة المرور" : "PASSWORD"}<input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" autoComplete={mode === "signup" ? "new-password" : "current-password"} /></label>
        {error && <div className="auth-error" role="alert">{error}</div>}
        {message && <div className="auth-success" role="status">{message}</div>}
        <button className="auth-submit" disabled={busy}>{busy ? (ar ? "جارٍ المعالجة…" : "PLEASE WAIT…") : mode === "signup" ? (ar ? "إنشاء الحساب" : "CREATE ACCOUNT") : (ar ? "تسجيل الدخول" : "LOG IN")}</button>
      </form>
      <button className="auth-switch" onClick={()=>{setMode(mode==="signup"?"login":"signup");setError("");setMessage("");}}>
        {mode === "signup" ? (ar ? "لديك حساب؟ سجّل الدخول" : "Already registered? Log in") : (ar ? "لا تملك حساباً؟ أنشئ حساباً" : "New player? Create an account")}
      </button>
    </section>
  </div>;
}
