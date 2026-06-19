import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { generateReferralCode } from "@/lib/referral";
import { sendPlanEmail } from "@/lib/mailer";
import type { Attribution, LeadStatus, LeadUpsert } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_STATUS: LeadStatus[] = ["started", "lead", "checkout", "purchased"];

function isEmail(v: unknown): v is string {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

/**
 * POST /api/lead
 * Create or update a lead (session id keyed). Called at quiz start, on each
 * step, and at email capture. Persists answers + UTM attribution and, when an
 * email is supplied, mints a referral code and (best-effort) emails the plan.
 */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const store = getStore();
  const existing = await store.getLead(id);

  const emailProvided = isEmail(body.email);
  const email = emailProvided ? (body.email as string).trim().toLowerCase() : undefined;

  // Forward-only status; default to "lead" once we have an email.
  let status: LeadStatus | undefined;
  if (typeof body.status === "string" && VALID_STATUS.includes(body.status as LeadStatus)) {
    status = body.status as LeadStatus;
  } else if (emailProvided) {
    status = "lead";
  }

  const attribution =
    body.attribution && typeof body.attribution === "object"
      ? (body.attribution as Attribution)
      : undefined;

  const upsert: LeadUpsert = {
    id,
    email,
    status,
    answers:
      body.answers && typeof body.answers === "object"
        ? (body.answers as Record<string, unknown>)
        : undefined,
    max_step: typeof body.max_step === "number" ? body.max_step : undefined,
    total_steps: typeof body.total_steps === "number" ? body.total_steps : undefined,
    goal: typeof body.goal === "string" ? body.goal : undefined,
    attribution,
    // Mint a referral code the first time we capture an email.
    referral_code:
      emailProvided && !existing?.referral_code ? generateReferralCode() : undefined,
    // Trust the server's view of the user agent, not the client's.
    user_agent: req.headers.get("user-agent") ?? undefined,
  };

  const lead = await store.upsertLead(upsert);

  // Send the "plan ready" email only on the first email capture.
  if (emailProvided && !existing?.email && lead.email) {
    await sendPlanEmail(lead.email);
  }

  return NextResponse.json({
    ok: true,
    id: lead.id,
    status: lead.status,
    referral_code: lead.referral_code,
  });
}
