import { NextRequest, NextResponse } from "next/server";

export type Role = "viewer" | "reviewer";

export function requireRole(request: NextRequest, allowed: Role[]) {
  const role = request.headers.get("x-user-role") as Role | null;
  if (!role || !allowed.includes(role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}
