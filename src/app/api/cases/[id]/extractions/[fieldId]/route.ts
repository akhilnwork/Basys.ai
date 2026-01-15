import { NextRequest, NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../../../../lib/api-utils";
import { requireRole } from "../../../../../../lib/auth";
import { getCaseById } from "../../../../../../lib/db";

type Params = Promise<{ id: string; fieldId: string }>;

export async function POST(
  request: NextRequest,
  context: { params: Params }
) {
  const denied = requireRole(request, ["reviewer"]);
  if (denied) return denied;
  const { id, fieldId } = await context.params;
  await simulateNetworkConditions();
  const payload = (await request.json()) as {
    newValue: string;
    reason: string;
    user: string;
  };
  const item = getCaseById(id);
  if (!item) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }
  const extraction = item.extractions.find((field) => field.fieldId === fieldId);
  if (!extraction) {
    return NextResponse.json({ error: "Extraction not found" }, { status: 404 });
  }

  const previousValue = extraction.value;
  extraction.value = payload.newValue;

  item.auditTrail.push({
    timestamp: new Date().toISOString(),
    user: payload.user,
    action: "Extraction Updated",
    details: `${extraction.label} updated from "${previousValue}" to "${payload.newValue}". Reason: ${payload.reason}`,
  });

  return NextResponse.json({ case: item, extraction });
}
