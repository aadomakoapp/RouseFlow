import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getStore } from "@/lib/db";
import { generateReferralCode } from "@/lib/referral";
import { verifyEntitlement } from "@/lib/revenuecat-server";
import { SITE_URL } from "@/lib/env";
import { pricing } from "@content/pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/confirm?session_id=<cs_...>
 * Confirms a Stripe Checkout Session from the success redirect and marks the
 * lead purchased if paid. This is a safety net so the thank-you page works even
 * before the webhook is configured (the webhook remains the source of truth in
 * production). Also returns referral info to power the share loop.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session_id");
  const stripe = getStripe();
  const store = getStore();

  let paid = false;
  let leadId = searchParams.get("sid");
  let amount: number | null = null;
  let currency: string | null = null;

  if (sessionId && stripe) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      paid = session.payment_status === "paid";
      leadId = session.metadata?.lead_id || session.client_reference_id || leadId;
      amount = session.amount_total ?? null;
      currency = (session.currency ?? null)?.toLowerCase() ?? null;
      if (paid && leadId) {
        await store.setPurchased({
          id: leadId,
          stripe_session_id: session.id,
          amount: amount ?? 0,
          currency: currency ?? "usd",
        });
      }
    } catch {
      // ignore — fall through and just return referral info if we can
    }
  }

  // RevenueCat fallback: if not paid via Stripe, verify the entitlement
  // server-side (covers the Web Billing flow, where there is no Stripe session).
  if (!paid && leadId) {
    const check = await verifyEntitlement(leadId);
    if (check.checked && check.active) {
      paid = true;
      await store.setPurchased({
        id: leadId,
        stripe_session_id: "",
        amount: amount ?? pricing.founding.amount,
        currency: currency ?? pricing.currency,
      });
    }
  }

  // Ensure a referral code for the share loop.
  let code: string | null = null;
  if (leadId) {
    const lead = await store.getLead(leadId);
    if (lead) {
      code = lead.referral_code;
      if (!code) {
        const updated = await store.upsertLead({
          id: leadId,
          referral_code: generateReferralCode(),
        });
        code = updated.referral_code;
      }
      if (lead.status === "purchased") paid = true;
      amount = amount ?? lead.amount;
      currency = currency ?? lead.currency;
    }
  }

  const all = await store.allLeads();
  const referredVisitors = code
    ? all.filter((l) => l.referred_by === code).length
    : 0;

  return NextResponse.json({
    ok: true,
    paid,
    amount,
    currency,
    code,
    shareUrl: code ? `${SITE_URL}/?ref=${encodeURIComponent(code)}` : null,
    referredVisitors,
  });
}
