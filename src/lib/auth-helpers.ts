import { NextResponse } from "next/server";
import type { SessionPayload } from "@/lib/session";
import { getSessionFromCookies } from "@/lib/session";

export async function requireSession() {
  const session = await getSessionFromCookies();
  if (!session) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { session };
}

export async function requireRole(role: SessionPayload["role"]) {
  const required = await requireSession();
  if ("error" in required) return required;

  if (required.session.role !== role) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }

  return required;
}
