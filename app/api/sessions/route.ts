import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  const db = await getDb();
  const sessions = await db.collection("interviewSessions").find({ userId: user.id }).sort({ createdAt: -1 }).limit(20).toArray();
  return NextResponse.json({ sessions: sessions.map(({ _id, userId: _userId, ...session }) => ({ id: _id.toString(), ...session })) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save your practice sessions." }, { status: 401 });
  const body = await request.json();
  const db = await getDb();
  const session = {
    userId: user.id,
    role: String(body.role || "Backend"),
    difficulty: String(body.difficulty || "Junior"),
    question: String(body.question || ""),
    technicalScore: Number(body.technicalScore || 0),
    communicationScore: Number(body.communicationScore || 0),
    wordCount: Number(body.wordCount || 0),
    wpm: Number(body.wpm || 0),
    fillerCount: Number(body.fillerCount || 0),
    transcript: String(body.transcript || "").slice(0, 5000),
    createdAt: new Date(),
  };
  const result = await db.collection("interviewSessions").insertOne(session);
  return NextResponse.json({ session: { id: result.insertedId.toString(), ...session } }, { status: 201 });
}
