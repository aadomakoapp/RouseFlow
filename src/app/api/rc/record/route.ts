import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { verifyEntitlement } from "@/lib/revenuecat-server";
import { pricing } from "@content/pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/rc/record  { id, transaction_id?, amount?, currency? }
 * Called by the paywall right after a successful RevenueCat purchase so the
 * thank-you page sees the lead as purchased immediately. When REVENUECAT_SECRET_KEY
 * is set, the entitlement is verified server-side first (the client can't fake it);
 * otherwise it records optimistically and the RevenueCat webhook stays the
 * source of truth.
 */
export async function POST(req: NextRequest) {
  let body: {
    id?: string;
    transaction_id?: string;
    amount?: number;
    currency?: string;
  };
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const id = typeof body.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  // Verify the entitlement when we can; reject only on a definitive "not active".
  const check = await verifyEntitlement(id);
  if (check.checked && !check.active) {
    return NextResponse.json(
      { ok: false, error: "Entitlement not active" },
      { status: 402 },
    );
  }

  const amount =
    typeof body.amount === "number" && Number.isFinite(body.amount)
      ? Math.round(body.amount)
      : pricing.founding.amount;
  const currency =
    typeof body.currency === "string" && body.currency
      ? body.currency.toLowerCase()
      : pricing.currency;
  const transactionId =
    typeof body.transaction_id === "string" ? body.transaction_id : "";

  const store = getStore();
  // Ensure a lead row exists (e.g. a landing-page buyer who skipped the quiz)
  // so setPurchased has something to update.
  await store.upsertLead({ id, status: "checkout" });
  const lead = await store.setPurchased({
    id,
    stripe_session_id: transactionId,
    amount,
    currency,
  });

  return NextResponse.json({ ok: true, recorded: Boolean(lead) });
}
