import { NextResponse } from "next/server";
import { simulateNetworkConditions } from "../../../lib/api-utils";
import { getAllCases } from "../../../lib/db";

export async function GET() {
  await simulateNetworkConditions();
  return NextResponse.json({ cases: getAllCases() });
}
