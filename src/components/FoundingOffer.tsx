"use client";

import { useEffect, useState } from "react";
import { pricing } from "@content/pricing";
import { foundingSection as f } from "@content/site";
import { getSessionId } from "@/lib/session";
import { PixelEvent, track } from "@/lib/analytics";

const DEADLINE_KEY = "pf_offer_deadline";

/**
 * Section 8 — Founding Member offer on the landing page. "Claim my founding
 * spot" opens the RevenueCat Web Billing purchase directly (the session id is
 * the appUserId); if RevenueCat isn't configured it falls back into the quiz
 * flow, and any purchase error also routes the user into the quiz.
 */
export default function FoundingOffer({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const remaining = useCountdown();
  const [loading, setLoading] = useState(false);

  const seatsPct = Math.min(
    100,
    Math.round((pricing.foundingSeatsClaimed / pricing.foundingSeatsTotal) * 100),
  );

  async function claim() {
    if (loading) return;
    track(PixelEvent.InitiateCheckout, {
      value: pricing.founding.amount / 100,
      currency: pricing.currency,
      content_name: pricing.product.name,
    });

    if (!paymentsEnabled) {
      window.location.href = "/quiz";
      return;
    }

    setLoading(true);
    const sid = getSessionId();
    const { purchaseFounding } = await import("@/lib/revenuecat");
    const outcome = await purchaseFounding({ appUserId: sid });

    if (outcome.status === "cancelled") {
      setLoading(false);
      return;
    }
    if (outcome.status === "error" || !outcome.entitled) {
      // Keep the user moving via the quiz rather than dead-ending on an error.
      window.location.href = "/quiz";
      return;
    }

    try {
      await fetch("/api/rc/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          id: sid,
          transaction_id: outcome.transactionId,
          amount: outcome.amount,
          currency: outcome.currency,
        }),
      });
    } catch {
      /* non-fatal */
    }
    window.location.href = `/thank-you?sid=${encodeURIComponent(sid)}&rc=1`;
  }

  return (
    <section id="founding" className="section scroll-mt-20">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-3xl border border-sage-200 bg-white p-7 shadow-soft sm:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sage-100/60 blur-2xl" aria-hidden="true" />

          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-sage-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {f.eyebrow}
            </span>
            <Countdown remaining={remaining} />
          </div>

          <h2 className="mt-5 font-serif text-3xl font-semibold sm:text-4xl">{f.title}</h2>
          <p className="mt-3 text-lg text-ink-soft text-pretty">{f.body}</p>

          {/* Launch-day anchor */}
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sage-50 px-3.5 py-1.5 text-sm font-semibold text-sage-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {f.launchNote}
          </p>

          {/* Price */}
          <div className="mt-6 flex items-end gap-3">
            <span className="font-serif text-5xl font-semibold text-sage-600">
              {pricing.founding.display}
            </span>
            <div className="pb-1">
              <span className="block text-sm text-ink-soft line-through">
                {pricing.normal.display} {pricing.normal.cadence}
              </span>
              <span className="block text-xs font-medium text-sage-600">
                {pricing.founding.cadence}
              </span>
            </div>
          </div>

          {/* Perks */}
          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-ink-soft">
            {f.perksTitle}
          </p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {pricing.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5 text-sm text-ink">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-600" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-pretty">{perk}</span>
              </li>
            ))}
          </ul>

          {/* Loud free bonus — the physical gua sha, framed as a real gift. */}
          <div className="mt-7 overflow-hidden rounded-2xl border-2 border-blush-300 bg-blush-50 p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blush-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                {pricing.bonus.tag}
              </span>
              <span className="text-xs font-semibold text-blush-700">{pricing.bonus.note}</span>
            </div>
            <div className="mt-4 flex items-start gap-4">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-2xl shadow-soft"
                aria-hidden="true"
              >
                🎁
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-ink">
                  {pricing.bonus.title}{" "}
                  <span className="align-middle text-base font-bold text-blush-700">· FREE</span>
                </p>
                <p className="mt-1.5 text-sm text-ink-soft text-pretty">{pricing.bonus.detail}</p>
              </div>
            </div>
          </div>

          {/* Scarcity */}
          <div className="mt-7">
            <div className="flex justify-between text-xs text-ink-soft">
              <span>Founding spots claimed</span>
              <span>
                {pricing.foundingSeatsClaimed} / {pricing.foundingSeatsTotal}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-sage-100">
              <div className="h-full rounded-full bg-sage-500" style={{ width: `${seatsPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            onClick={claim}
            disabled={loading}
            className="btn-primary btn-lg mt-7 w-full"
          >
            {loading ? f.ctaProcessing : f.cta}
          </button>

          <p className="mt-3 text-center text-xs text-ink-faint">
            {paymentsEnabled ? f.secureNote : f.disabledNote}
          </p>
          <p className="mt-1 text-center text-xs text-ink-faint">{pricing.guarantee}</p>
        </div>
      </div>
    </section>
  );
}

function Countdown({ remaining }: { remaining: number }) {
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-50 px-3 py-1 text-sm font-medium text-blush-700 tabular-nums">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="13" r="8" stroke="currentColor" strokeWidth="2" />
        <path d="M12 9v4l2.5 2.5M9 3h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {remaining > 0 ? `Offer ends in ${mm}:${ss}` : "Offer ending soon"}
    </span>
  );
}

/** Rolling per-visitor countdown persisted in localStorage (shared with paywall). */
function useCountdown(): number {
  const [remaining, setRemaining] = useState(pricing.countdownMinutes * 60);

  useEffect(() => {
    let deadline: number;
    try {
      const stored = window.localStorage.getItem(DEADLINE_KEY);
      deadline = stored ? Number(stored) : 0;
      if (!deadline || Number.isNaN(deadline) || deadline < Date.now()) {
        deadline = Date.now() + pricing.countdownMinutes * 60 * 1000;
        window.localStorage.setItem(DEADLINE_KEY, String(deadline));
      }
    } catch {
      deadline = Date.now() + pricing.countdownMinutes * 60 * 1000;
    }

    const tick = () => {
      const secs = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setRemaining(secs);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return remaining;
}
