import Link from "next/link";
import { ArrowLeft, Mic2 } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return <main className="auth-shell"><div className="auth-card"><Link href="/" className="brand-mark"><span><Mic2 className="h-5 w-5" /></span>PrepPilot AI</Link><div className="mt-12"><Link href="/" className="back-link"><ArrowLeft className="h-4 w-4" />Back to home</Link><p className="eyebrow mt-8">Start your journey</p><h1 className="auth-title">Create your practice account.</h1><p className="auth-copy">Your profile and interview history stay connected to your account.</p><AuthForm mode="register" /><p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p></div></div><div className="auth-aside"><p className="eyebrow">A better routine</p><h2>Small practice. Big confidence.</h2><p>Choose a role, record an answer, and use your feedback to sharpen the next one.</p><div className="stat-row"><div><strong>5+</strong><span>Question tracks</span></div><div><strong>3</strong><span>Simple steps</span></div><div><strong>100%</strong><span>Private history</span></div></div></div></main>;
}
