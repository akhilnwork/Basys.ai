import { NextRequest, NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../../lib/api-utils";
import { getCaseById } from "../../../../lib/db";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(_: NextRequest, { params }: Params) {
  await simulateNetworkConditions();
  const { id } = await params;
  const item = getCaseById(id);
  if (!item) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }
  return NextResponse.json({ case: item });
}
