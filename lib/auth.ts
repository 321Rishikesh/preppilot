import "server-only";

import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

const COOKIE_NAME = "preppilot_session";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "development-secret-change-me");

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  bio: string;
  createdAt: string;
};

export type UserDocument = {
  _id: ObjectId;
  name: string;
  email: string;
  role?: string;
  bio?: string;
  createdAt: Date | string;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(userId: string) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { httpOnly: true, expires: new Date(0), path: "/" });
}

export async function getCurrentUser() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    const userId = typeof payload.userId === "string" ? payload.userId : "";
    if (!ObjectId.isValid(userId)) return null;

    const db = await getDb();
    const user = await db.collection("users").findOne({ _id: new ObjectId(userId) });
    if (!user) return null;

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role || "Candidate",
      bio: user.bio || "",
      createdAt: new Date(user.createdAt).toISOString(),
    } satisfies SafeUser;
  } catch {
    return null;
  }
}

export function publicUser(user: UserDocument): SafeUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role || "Candidate",
    bio: user.bio || "",
    createdAt: new Date(user.createdAt).toISOString(),
  };
}
