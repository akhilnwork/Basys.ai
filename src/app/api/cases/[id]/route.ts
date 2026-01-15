import { NextRequest, NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../../lib/api-utils";
import { requireRole } from "../../../../lib/auth";
import { getCaseById } from "../../../../lib/db";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(_: NextRequest, { params }: Params) {
  const denied = requireRole(_, ["viewer", "reviewer"]);
  if (denied) return denied;
  await simulateNetworkConditions();
  const { id } = await params;
  const item = getCaseById(id);
  if (!item) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }
  return NextResponse.json({ case: item });
}
