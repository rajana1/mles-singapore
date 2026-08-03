import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth-server";

/** Returns 401/403 response if not an administrator; otherwise null. */
export function requireAdmin(req: NextRequest): NextResponse | null {
  const session = getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Please sign in as an administrator" }, { status: 401 });
  }
  if (session.role !== "administrator") {
    return NextResponse.json({ error: "Admin access only" }, { status: 403 });
  }
  return null;
}
