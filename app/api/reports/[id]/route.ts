import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
type StoredQuestion = { text: string; answer?: string; evaluation?: { score?: number } | null };
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser(); if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  const { id } = await params; if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Invalid interview id." }, { status: 400 });
  const db = await getDb(); const interview = await db.collection("interviews").findOne({ _id: new ObjectId(id), userId: user.id }); if (!interview) return NextResponse.json({ error: "Report not found." }, { status: 404 });
  const evaluations = (interview.questions as StoredQuestion[]).map((q) => ({ question: q.text, answer: q.answer || "Skipped", evaluation: q.evaluation || null })); const scores = evaluations.map((item) => item.evaluation?.score).filter((score): score is number => typeof score === "number"); const average = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) : 0;
  return NextResponse.json({ report: { id, role: interview.role, mode: interview.mode, difficulty: interview.difficulty, createdAt: interview.createdAt, overallScore: average, evaluations } });
}
