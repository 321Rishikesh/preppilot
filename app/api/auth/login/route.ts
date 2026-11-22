import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { createSession, publicUser, UserDocument, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const db = await getDb();
    const user = await db.collection("users").findOne({ email: String(email || "").trim().toLowerCase() });
    if (!user || !(await verifyPassword(String(password || ""), user.passwordHash))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
    await createSession(user._id.toString());
    return NextResponse.json({ user: publicUser(user as unknown as UserDocument) });
  } catch (error) {
    console.error("Login error", error);
    return NextResponse.json({ error: "Unable to sign you in right now." }, { status: 500 });
  }
}
