"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase/client";

type Profile = {
  user_id: string;
  username: string;
  display_name: string | null;
  preferred_language: "en" | "ar";
  total_points: number;
  level: number;
};

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      if (!supabase) { if (active) { setError("Database connection is not configured."); setLoading(false); } return; }
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { router.replace("/"); return; }
      if (!active) return;
      setEmail(auth.user.email || "");
      const { data, error: profileError } = await supabase.from("sg_player_profiles")
        .select("user_id,username,display_name,preferred_language,total_points,level")
        .eq("user_id", auth.user.id).maybeSingle();
      if (!active) return;
      if (profileError) { setError(profileError.message); setLoading(false); return; }
      if (data) {
        setProfile(data as Profile);
        setUsername(data.username || "");
        setDisplayName(data.display_name || "");
        setLanguage(data.preferred_language || "en");
      } else {
        const meta = auth.user.user_metadata || {};
        const candidate = String(meta.username || "").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20);
        setUsername(candidate.length >= 3 ? candidate : "player_" + auth.user.id.replace(/-/g, "").slice(0, 8));
        setDisplayName(String(meta.display_name || ""));
      }
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [router]);

  async function save(e: FormEvent) {
    e.preventDefault(); setError(""); setMessage("");
    if (!supabase) return;
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (clean.length < 3 || clean.length > 24) { setError("Username must be 3–24 characters (letters, numbers, underscore)."); return; }
    setSaving(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Please sign in again.");
      const values = { user_id: auth.user.id, username: clean, display_name: displayName.trim() || clean, preferred_language: language };
      const result = profile
        ? await supabase.from("sg_player_profiles").update({ username: values.username, display_name: values.display_name, preferred_language: values.preferred_language }).eq("user_id", auth.user.id)
        : await supabase.from("sg_player_profiles").insert(values);
      if (result.error) throw result.error;
      const { data } = await supabase.from("sg_player_profiles").select("user_id,username,display_name,preferred_language,total_points,level").eq("user_id", auth.user.id).single();
      setProfile(data as Profile);
      setMessage("Your player profile has been saved.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save your profile."); }
    finally { setSaving(false); }
  }

  async function logout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.replace("/");
  }

  if (loading) return <main className="profile-page"><p>Loading player profile…</p></main>;
  return <main className="profile-page">
    <div className="profile-shell">
      <Link href="/" className="profile-back">← SMART GAMES</Link>
      <header className="profile-heading"><span>PLAYER AREA</span><h1>YOUR PROFILE</h1><p>Manage your player identity and track your progress.</p></header>
      <section className="profile-stats">
        <div><small>TOTAL POINTS</small><strong>{profile?.total_points ?? 0}</strong></div>
        <div><small>PLAYER LEVEL</small><strong>{profile?.level ?? 1}</strong></div>
        <div><small>ACCOUNT</small><strong className="account-state">ACTIVE</strong></div>
      </section>
      <form className="profile-form" onSubmit={save}>
        <h2>PLAYER DETAILS</h2>
        <label>EMAIL<input value={email} readOnly /></label>
        <label>PLAYER NAME<input required minLength={3} maxLength={24} value={username} onChange={e=>setUsername(e.target.value)} /></label>
        <label>DISPLAY NAME<input maxLength={40} value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="How other players see you" /></label>
        <label>PREFERRED LANGUAGE<select value={language} onChange={e=>setLanguage(e.target.value as "en" | "ar")}><option value="en">English</option><option value="ar">العربية</option></select></label>
        {error && <p className="profile-error" role="alert">{error}</p>}
        {message && <p className="profile-success" role="status">{message}</p>}
        <button className="profile-save" disabled={saving}>{saving ? "SAVING…" : "SAVE PROFILE"}</button>
      </form>
      <button className="profile-logout" onClick={logout}>LOG OUT</button>
    </div>
  </main>;
}
