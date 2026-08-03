import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteConfig } from "@/config/site";

const COOKIE = "mles_session";

export type SessionPayload = {
  email: string;
  role: "administrator" | "parent" | "teacher" | "student";
};

export function encodeSession(payload: SessionPayload): string {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

export function decodeSession(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  try {
    const json = Buffer.from(token, "base64url").toString("utf8");
    const data = JSON.parse(json) as SessionPayload;
    if (!data?.email || !data?.role) return null;
    return data;
  } catch {
    return null;
  }
}

export function validateCredentials(
  email: string,
  password: string,
): SessionPayload | null {
  const normalised = email.trim().toLowerCase();
  const match = Object.values(siteConfig.demoAccounts).find(
    (a) => a.email.toLowerCase() === normalised && a.password === password,
  );
  if (!match) return null;
  return { email: match.email, role: match.role as SessionPayload["role"] };
}

export function setSessionCookie(response: NextResponse, payload: SessionPayload) {
  response.cookies.set(COOKIE, encodeSession(payload), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function getSessionFromRequest(req: NextRequest): SessionPayload | null {
  return decodeSession(req.cookies.get(COOKIE)?.value);
}

export { COOKIE as SESSION_COOKIE };
