import { NextRequest, NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../lib/api-utils";
import { requireRole } from "../../../lib/auth";
import { getAllCases } from "../../../lib/db";

export async function GET(request: NextRequest) {
  const denied = requireRole(request, ["viewer", "reviewer"]);
  if (denied) return denied;
  await simulateNetworkConditions();
  const cases = getAllCases().map((item) => ({
    caseId: item.caseId,
    status: item.status,
    specialty: item.specialty,
    receivedAt: item.receivedAt,
    slaDeadline: item.slaDeadline,
    member: { name: item.member.name },
  }));
  return NextResponse.json({ cases });
}
