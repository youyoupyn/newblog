import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { and, eq, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { admins, sessions } from "@/lib/db/schema";

export const SESSION_COOKIE = "blog_session";
const SESSION_SECONDS = Number(process.env.SESSION_DAYS ?? 7) * 24 * 60 * 60;

export async function verifyCredentials(username: string, password: string) {
  const rows = await db
    .select()
    .from(admins)
    .where(eq(admins.username, username))
    .limit(1);
  const admin = rows[0];
  if (!admin) return null;

  const matched = await bcrypt.compare(password, admin.passwordHash);
  return matched ? admin : null;
}

export async function createSession(adminId: number) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;

  await db.insert(sessions).values({ token, adminId, expiresAt });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt * 1000),
  });
}

export async function getCurrentAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const now = Math.floor(Date.now() / 1000);
  const rows = await db
    .select({ id: admins.id, username: admins.username })
    .from(sessions)
    .innerJoin(admins, eq(sessions.adminId, admins.id))
    .where(and(eq(sessions.token, token), gt(sessions.expiresAt, now)))
    .limit(1);

  return rows[0] ?? null;
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await db.delete(sessions).where(eq(sessions.token, token));
  }

  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAdmin() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
