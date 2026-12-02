import { NextResponse } from "next/server";
import { getActiveOperator } from "@/lib/auth";
import { appendMessage, getRequestById, markPromotedToS14 } from "@/lib/db";
import { promoteRequestToS14 } from "@/lib/s14-bridge";

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const operator = await getActiveOperator();
  if (!operator) {
    return NextResponse.json({ error: "Operator authentication required." }, { status: 401 });
  }
  const { id } = await ctx.params;
  const existing = getRequestById(id);
  if (!existing) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  const outcome = await promoteRequestToS14(existing);
  const updated = markPromotedToS14(id, outcome.engagementId, outcome.syncStatus);
  appendMessage(id, "SYSTEM", operator.sub, outcome.message);

  return NextResponse.json({
    outcome,
    request: updated,
  });
}
