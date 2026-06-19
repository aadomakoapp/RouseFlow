import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getStore } from "@/lib/db";
import { SITE_URL, serverEnv } from "@/lib/env";
import { pricing } from "@content/pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/checkout  { id: sessionId }
 * Creates a Stripe Checkout Session for the founding offer and returns its URL.
 * Marks the lead as "checkout" (InitiateCheckout). Responds with configured:false
 * when Stripe keys aren't set so the UI can degrade gracefully.
 */
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { ok: false, configured: false, error: "Stripe is not configured." },
      { status: 503 },
    );
  }

  let body: { id?: string };
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  const id = typeof body.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const store = getStore();
  const lead = await store.getLead(id);

  // Either a preconfigured Price, or an inline price from content/pricing.ts.
  const priceId = serverEnv.stripePriceId();
  const lineItem = priceId
    ? { price: priceId, quantity: 1 }
    : {
        quantity: 1,
        price_data: {
          currency: pricing.currency,
          unit_amount: pricing.founding.amount,
          product_data: {
            name: pricing.product.name,
            description: pricing.product.description,
          },
        },
      };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem],
      client_reference_id: id,
      metadata: { lead_id: id },
      customer_email: lead?.email ?? undefined,
      allow_promotion_codes: true,
      success_url: `${SITE_URL}/thank-you?session_id={CHECKOUT_SESSION_ID}&sid=${encodeURIComponent(id)}`,
      cancel_url: `${SITE_URL}/quiz?checkout=cancelled`,
    });

    // Record InitiateCheckout server-side too.
    await store.upsertLead({ id, status: "checkout" });

    return NextResponse.json({ ok: true, url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
