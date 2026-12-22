"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/auth/${isRegister ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || `Request failed (${response.status}).`);
        setLoading(false);
        return;
      }
      router.push("/profile");
    } catch {
      setError("The server could not be reached. Make sure the dev server is running and try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {isRegister && <label className="block"><span className="field-label">Full name</span><span className="field-wrap"><UserRound /><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Rishikesh Kumar" /></span></label>}
      <label className="block"><span className="field-label">Email address</span><span className="field-wrap"><Mail /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></span></label>
      <label className="block"><span className="field-label">Password</span><span className="field-wrap"><LockKeyhole /><input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" /></span></label>
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button disabled={loading} className="primary-button w-full" type="submit">{loading ? "Please wait…" : isRegister ? "Create account" : "Sign in"}<ArrowRight className="h-4 w-4" /></button>
    </form>
  );
}
