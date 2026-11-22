"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, LogOut, Save, Sparkles, Target, TrendingUp } from "lucide-react";

type User = { id: string; name: string; email: string; role: string; bio: string; createdAt: string };
type Session = { id: string; role: string; difficulty: string; question: string; technicalScore: number; communicationScore: number; wpm: number; createdAt: string };

export default function ProfileClient() {
  const [user, setUser] = useState<User | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [bio, setBio] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => { Promise.all([fetch("/api/auth/me"), fetch("/api/sessions")]).then(async ([userResponse, sessionsResponse]) => { const userData = await userResponse.json(); if (!userData.user) { router.push("/login"); return; } setUser(userData.user); setName(userData.user.name); setRole(userData.user.role); setBio(userData.user.bio); const sessionData = await sessionsResponse.json(); setSessions(sessionData.sessions || []); }); }, [router]);
  if (!user) return <main className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">Loading your profile…</main>;
  const average = sessions.length ? Math.round(sessions.reduce((total, item) => total + item.technicalScore, 0) / sessions.length) : 0;

  async function saveProfile() { const response = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, role, bio }) }); const data = await response.json(); if (response.ok) { setUser(data.user); setMessage("Profile updated successfully."); } else setMessage(data.error || "Could not update profile."); }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); router.push("/"); }

  return <main className="min-h-screen bg-[#f7f9fc] pb-20"><header className="profile-header"><div className="site-container flex items-center justify-between"><Link href="/" className="brand-mark"><span><Sparkles className="h-5 w-5" /></span>PrepPilot AI</Link><button onClick={logout} className="ghost-button"><LogOut className="h-4 w-4" />Log out</button></div></header><div className="site-container pt-12"><Link href="/" className="back-link"><ArrowLeft className="h-4 w-4" />Back to dashboard</Link><div className="mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">Your workspace</p><h1 className="page-title">Hey, {user.name.split(" ")[0]}.</h1><p className="page-subtitle">Review your progress and keep your interview practice moving forward.</p></div><Link href="/#demo" className="primary-button">Practice a question <TrendingUp className="h-4 w-4" /></Link></div><div className="stats-grid mt-10"><div className="stat-card"><Target /><span>Sessions completed</span><strong>{sessions.length}</strong></div><div className="stat-card"><TrendingUp /><span>Average technical score</span><strong>{average}%</strong></div><div className="stat-card"><CalendarDays /><span>Member since</span><strong>{new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</strong></div></div><div className="profile-grid mt-8"><section className="panel"><div className="panel-heading"><div><p className="eyebrow">Personal profile</p><h2>Make it yours</h2></div><div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div></div><div className="space-y-5 mt-8"><label className="block"><span className="field-label">Full name</span><input className="text-input" value={name} onChange={(e) => setName(e.target.value)} /></label><label className="block"><span className="field-label">Email address</span><input className="text-input bg-slate-50" value={user.email} disabled /></label><label className="block"><span className="field-label">Target role</span><input className="text-input" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Frontend Developer" /></label><label className="block"><span className="field-label">Short bio</span><textarea className="text-input min-h-28 resize-none" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="What are you preparing for?" /></label><div className="flex items-center gap-4"><button onClick={saveProfile} className="primary-button"><Save className="h-4 w-4" />Save changes</button>{message && <span className="text-sm text-emerald-600">{message}</span>}</div></div></section><section className="panel"><div className="panel-heading"><div><p className="eyebrow">Practice history</p><h2>Recent sessions</h2></div></div>{sessions.length === 0 ? <div className="empty-state"><Sparkles className="h-6 w-6" /><p>Your completed sessions will appear here.</p><Link href="/#demo">Start your first practice</Link></div> : <div className="session-list mt-6">{sessions.map((session) => <div key={session.id} className="session-item"><div><div className="flex items-center gap-2"><span className="session-role">{session.role}</span><span className="session-difficulty">{session.difficulty}</span></div><p>{session.question}</p><small>{new Date(session.createdAt).toLocaleDateString()} · {session.wpm} WPM</small></div><div className="score-pill">{session.technicalScore}%<span>technical</span></div></div>)}</div>}</section></div></div></main>;
}
