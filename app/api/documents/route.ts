import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { extractDocument } from "@/lib/file-extract";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "Choose a PDF or DOCX file." }, { status: 400 });
    const text = await extractDocument(file);
    if (text.length < 40) return NextResponse.json({ error: "We could not find readable text in that document." }, { status: 422 });
    const kind = String(form.get("kind") || "resume") === "job" ? "job" : "resume";
    const db = await getDb();
    const result = await db.collection("documents").insertOne({ userId: user.id, kind, fileName: file.name.slice(0, 160), text, createdAt: new Date() });
    return NextResponse.json({ document: { id: result.insertedId.toString(), kind, fileName: file.name, text } }, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to process document." }, { status: 500 }); }
}
