import { NextResponse } from "next/server";
import { getActiveOperator } from "@/lib/auth";
import { appendMessage, getRequestById, updateRequestControlState } from "@/lib/db";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const operator = await getActiveOperator();
  if (!operator) {
    return NextResponse.json({ error: "Operator authentication required." }, { status: 401 });
  }
  const { id } = await ctx.params;
  const existing = getRequestById(id);
  if (!existing) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  const body = (await req.json()) as { message?: string; nextStatus?: string };
  const text = String(body.message || "").trim();
  if (!text) {
    return NextResponse.json({ error: "Response body cannot be empty." }, { status: 400 });
  }

  const msg = appendMessage(id, "OPERATOR", operator.sub, text);
  if (existing.status === "NEW") {
    updateRequestControlState(id, "IN_REVIEW", existing.internalNotes);
  } else if (body.nextStatus === "PROPOSAL_SENT" || body.nextStatus === "RESOLVED") {
    updateRequestControlState(id, body.nextStatus, existing.internalNotes);
  }
  return NextResponse.json({ message: msg, request: getRequestById(id) }, { status: 201 });
}
