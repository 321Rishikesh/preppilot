import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

export async function PATCH(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });

  const { name, role, bio } = await request.json();
  if (String(name || "").trim().length < 2) return NextResponse.json({ error: "Name is too short." }, { status: 400 });
  const db = await getDb();
  await db.collection("users").updateOne(
    { _id: new ObjectId(currentUser.id) },
    { $set: { name: String(name).trim(), role: String(role || "Candidate").trim().slice(0, 60), bio: String(bio || "").trim().slice(0, 280), updatedAt: new Date() } },
  );
  return NextResponse.json({ user: await getCurrentUser() });
}
