import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { answerSchema, runAI } from "@/lib/ai";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  const { id } = await params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Invalid interview id." }, { status: 400 });
  const db = await getDb();
  const interview = await db.collection("interviews").findOne({ _id: new ObjectId(id), userId: user.id });
  if (!interview) return NextResponse.json({ error: "Interview not found." }, { status: 404 });
  const { _id, userId: _userId, ...safe } = interview;
  return NextResponse.json({ interview: { id: _id.toString(), ...safe } });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  const { id } = await params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Invalid interview id." }, { status: 400 });
  try {
    const body = await request.json();
    const db = await getDb();
    const interview = await db.collection("interviews").findOne({ _id: new ObjectId(id), userId: user.id });
    if (!interview) return NextResponse.json({ error: "Interview not found." }, { status: 404 });
    const index = Number(body.questionIndex);
    const answer = String(body.answer || "").trim().slice(0, 12_000);
    if (!Number.isInteger(index) || !interview.questions?.[index] || !answer) return NextResponse.json({ error: "A valid question and answer are required." }, { status: 400 });
    const question = interview.questions[index];
    const evaluation = await runAI<Record<string, unknown>>("Evaluate only the candidate answer against the exact question using the rubric. Accept technically correct alternatives and do not infer personality.", `Question: ${question.text}\nCandidate answer: ${answer}\nRole: ${interview.role}\nDifficulty: ${interview.difficulty}`, answerSchema);
    const questions = [...interview.questions];
    questions[index] = { ...question, answer, evaluation, answeredAt: new Date() };
    const done = questions.every((item) => item.answer);
    await db.collection("interviews").updateOne({ _id: new ObjectId(id), userId: user.id }, { $set: { questions, status: done ? "completed" : "in_progress", updatedAt: new Date(), completedAt: done ? new Date() : null } });
    return NextResponse.json({ evaluation, completed: done });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to evaluate answer." }, { status: 500 });
  }
}
