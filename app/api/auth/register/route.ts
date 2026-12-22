import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { createSession, hashPassword, publicUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim();

    if (cleanName.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (String(password || "").length < 8) return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });

    const db = await getDb();
    const users = db.collection("users");
    const existing = await users.findOne({ email: normalizedEmail });
    if (existing) return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });

    const user = {
      name: cleanName,
      email: normalizedEmail,
      passwordHash: await hashPassword(password),
      role: "Candidate",
      bio: "",
      createdAt: new Date(),
    };
    const result = await users.insertOne(user);
    await createSession(result.insertedId.toString());
    return NextResponse.json({ user: publicUser({ ...user, _id: result.insertedId }) }, { status: 201 });
  } catch (error) {
    console.error("Registration error", error);
    const message = error instanceof Error ? error.message : "Unknown registration error";
    const isDatabaseError = /mongo|mongodb|server selection|connect|MONGODB_URI/i.test(message);
    return NextResponse.json({ error: process.env.NODE_ENV === "development" && !isDatabaseError ? message : isDatabaseError ? "The database is unavailable. Check MONGODB_URI and restart the dev server after updating it." : "Unable to create your account right now." }, { status: 500 });
  }
}
