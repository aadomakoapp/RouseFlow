import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getStore } from "@/lib/db";
import { serverEnv } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/webhook — Stripe webhook endpoint.
 * Register this URL in the Stripe dashboard for the `checkout.session.completed`
 * event and put the signing secret in STRIPE_WEBHOOK_SECRET. On a completed,
 * paid session we mark the lead as purchased (idempotent).
 */
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const secret = serverEnv.stripeWebhookSecret();
  if (!stripe || !secret) {
    return NextResponse.json(
      { ok: false, error: "Webhook not configured" },
      { status: 503 },
    );
  }

  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig ?? "", secret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "bad signature";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const leadId = session.metadata?.lead_id || session.client_reference_id;
    if (leadId && session.payment_status === "paid") {
      await getStore().setPurchased({
        id: leadId,
        stripe_session_id: session.id,
        amount: session.amount_total ?? 0,
        currency: (session.currency ?? "usd").toLowerCase(),
      });
    }
  }

  return NextResponse.json({ received: true });
}
