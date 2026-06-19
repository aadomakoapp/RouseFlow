import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { serverEnv } from "@/lib/env";
import { pricing } from "@content/pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/rc/webhook — RevenueCat webhook endpoint (the production source of
 * truth for purchases). Register this URL in the RevenueCat dashboard
 * (Project → Integrations → Webhooks) and set its Authorization header value
 * to match REVENUECAT_WEBHOOK_AUTH. On a purchase event we mark the matching
 * lead (keyed by app_user_id == our session id) as purchased — idempotently.
 */
const PURCHASE_EVENTS = new Set([
  "INITIAL_PURCHASE",
  "NON_RENEWING_PURCHASE",
  "RENEWAL",
  "UNCANCELLATION",
]);

export async function POST(req: NextRequest) {
  const expected = serverEnv.revenuecatWebhookAuth();
  if (expected && req.headers.get("authorization") !== expected) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let body: { event?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
  }

  const event = body.event;
  const type = typeof event?.type === "string" ? event.type : "";

  if (event && PURCHASE_EVENTS.has(type)) {
    const id = typeof event.app_user_id === "string" ? event.app_user_id : "";
    if (id) {
      const priceMajor =
        typeof event.price_in_purchased_currency === "number"
          ? event.price_in_purchased_currency
          : typeof event.price === "number"
            ? event.price
            : null;
      const currency =
        typeof event.currency === "string" ? event.currency.toLowerCase() : pricing.currency;
      const transactionId =
        typeof event.transaction_id === "string"
          ? event.transaction_id
          : typeof event.id === "string"
            ? event.id
            : "";

      await getStore().setPurchased({
        id,
        stripe_session_id: transactionId,
        amount: priceMajor != null ? Math.round(priceMajor * 100) : pricing.founding.amount,
        currency,
      });
    }
  }

  return NextResponse.json({ received: true });
}
