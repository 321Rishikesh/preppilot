import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { questionSchema, runAI } from "@/lib/ai";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  try {
    const body = await request.json();
    const mode = String(body.mode || "Technical Interview").slice(0, 80);
    const role = String(body.role || user.role || "Software Engineer").slice(0, 120);
    const difficulty = String(body.difficulty || "Intermediate").slice(0, 40);
    const count = Math.min(Math.max(Number(body.questionCount) || 5, 1), 12);
    const resumeText = String(body.resumeText || "").slice(0, 30_000);
    const jobDescription = String(body.jobDescription || "").slice(0, 30_000);
    const result = await runAI<{ questions: { text: string; type: string; rationale: string }[] }>(
      "You generate grounded mock interview questions. Do not invent candidate experience. If resume context is absent, ask role-appropriate questions without claiming personal history.",
      `Create exactly ${count} distinct questions for a ${role} candidate. Mode: ${mode}. Difficulty: ${difficulty}. Resume context:\n${resumeText || "Not provided"}\nJob description context:\n${jobDescription || "Not provided"}`,
      questionSchema,
    );
    if (!Array.isArray(result.questions) || result.questions.length === 0) throw new Error("Invalid question response.");
    const db = await getDb();
    const interview = { userId: user.id, mode, role, difficulty, duration: Number(body.duration) || 20, questions: result.questions.slice(0, count).map((question) => ({ ...question, answer: "", evaluation: null })), status: "in_progress", createdAt: new Date(), updatedAt: new Date() };
    const saved = await db.collection("interviews").insertOne(interview);
    return NextResponse.json({ interview: { id: saved.insertedId.toString(), ...interview } }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to start interview.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  const db = await getDb();
  const interviews = await db.collection("interviews").find({ userId: user.id }).sort({ createdAt: -1 }).limit(30).toArray();
  return NextResponse.json({ interviews: interviews.map(({ _id, userId: _userId, ...item }) => ({ id: _id.toString(), ...item })) });
}
