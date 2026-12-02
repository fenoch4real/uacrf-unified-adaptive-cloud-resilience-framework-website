import { NextResponse } from "next/server";
import { getActiveOperator } from "@/lib/auth";
import { appendMessage, getRequestById, updateRequestControlState } from "@/lib/db";
import type { RequestStatus } from "@/lib/types";

const ALLOWED_STATUS = new Set<RequestStatus>([
  "NEW",
  "IN_REVIEW",
  "PROPOSAL_SENT",
  "PROMOTED_TO_S14",
  "RESOLVED",
]);

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const operator = await getActiveOperator();
  if (!operator) {
    return NextResponse.json({ error: "Operator authentication required." }, { status: 401 });
  }
  const { id } = await ctx.params;
  const existing = getRequestById(id);
  if (!existing) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  const body = (await req.json()) as { status?: RequestStatus; internalNotes?: string };
  const status = body.status || existing.status;
  if (!ALLOWED_STATUS.has(status)) {
    return NextResponse.json({ error: "Unsupported status transition." }, { status: 400 });
  }

  const updated = updateRequestControlState(
    id,
    status,
    body.internalNotes !== undefined ? body.internalNotes : existing.internalNotes,
  );
  if (status !== existing.status) {
    appendMessage(id, "SYSTEM", operator.sub, `Lifecycle status updated to ${status}.`);
  }
  return NextResponse.json({ request: updated });
}
