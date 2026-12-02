import { NextResponse } from "next/server";
import { getActiveOperator } from "@/lib/auth";
import { getIntakeMetrics, listIntakeRequests, listMessagesForRequest } from "@/lib/db";

export async function GET(req: Request) {
  const operator = await getActiveOperator();
  if (!operator) {
    return NextResponse.json({ error: "Operator authentication required." }, { status: 401 });
  }
  const url = new URL(req.url);
  const statusFilter = url.searchParams.get("status") || "ALL";
  const requests = listIntakeRequests(statusFilter).map((item) => ({
    ...item,
    messages: listMessagesForRequest(item.id),
  }));
  return NextResponse.json({
    operator: operator.sub,
    metrics: getIntakeMetrics(),
    requests,
  });
}
