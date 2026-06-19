import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { generateReferralCode } from "@/lib/referral";
import { SITE_URL } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/referral?id=<sessionId>   -> ensures + returns this lead's code
 * GET /api/referral?code=<CODE>       -> stats for an arbitrary code
 * Returns the share URL and how many people the code has referred.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const codeParam = searchParams.get("code");
  const store = getStore();

  let code = codeParam ?? null;

  if (id) {
    const lead = await store.getLead(id);
    if (!lead) {
      return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
    }
    if (!lead.referral_code) {
      const updated = await store.upsertLead({
        id,
        referral_code: generateReferralCode(),
      });
      code = updated.referral_code;
    } else {
      code = lead.referral_code;
    }
  }

  if (!code) {
    return NextResponse.json({ ok: false, error: "Missing id or code" }, { status: 400 });
  }

  const all = await store.allLeads();
  const referred = all.filter((l) => l.referred_by === code);
  const referredPurchases = referred.filter((l) => l.status === "purchased").length;

  return NextResponse.json({
    ok: true,
    code,
    shareUrl: `${SITE_URL}/?ref=${encodeURIComponent(code)}`,
    referredVisitors: referred.length,
    referredPurchases,
  });
}
