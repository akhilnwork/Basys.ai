import { NextRequest, NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../../../lib/api-utils";
import { requireRole } from "../../../../../lib/auth";
import { getCaseById } from "../../../../../lib/db";

type Params = Promise<{ id: string }>;

export async function POST(
  request: NextRequest,
  context: { params: Params }
) {
  const denied = requireRole(request, ["reviewer"]);
  if (denied) return denied;
  const { id } = await context.params;
  await simulateNetworkConditions();
  const payload = (await request.json()) as {
    decision: "NEW" | "IN_REVIEW" | "NEEDS_INFO" | "APPROVED" | "DENIED";
    reason: string;
  };

  const item = getCaseById(id);
  if (!item) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }

  item.status = payload.decision;
  item.aiRecommendation = {
    decision: payload.decision,
    rationale: [payload.reason],
  };
  item.auditTrail.push({
    timestamp: new Date().toISOString(),
    user: "system",
    action: "Decision Submitted",
    details: `Decision set to ${payload.decision}. Reason: ${payload.reason}`,
  });

  return NextResponse.json({ case: item });
}
