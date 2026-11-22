import Link from "next/link";
import { ArrowLeft, Mic2, ShieldCheck } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return <main className="auth-shell"><div className="auth-card"><Link href="/" className="brand-mark"><span><Mic2 className="h-5 w-5" /></span>PrepPilot AI</Link><div className="mt-12"><Link href="/" className="back-link"><ArrowLeft className="h-4 w-4" />Back to home</Link><p className="eyebrow mt-8">Welcome back</p><h1 className="auth-title">Your next interview starts here.</h1><p className="auth-copy">Sign in to save practice sessions, track your progress, and keep improving.</p><AuthForm mode="login" /><p className="auth-switch">New to PrepPilot? <Link href="/register">Create an account</Link></p></div><div className="auth-note"><ShieldCheck className="h-4 w-4" /> Your password is encrypted before it is stored.</div></div><div className="auth-aside"><p className="eyebrow">Practice with purpose</p><h2>Turn every answer into progress.</h2><p>Build confidence with structured technical interview practice and a private history of your results.</p><div className="quote-card">“The fastest way to feel ready is to practice in a safe place first.”<span>— PrepPilot coaching principle</span></div></div></main>;
}
