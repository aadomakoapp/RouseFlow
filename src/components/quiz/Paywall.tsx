"use client";

import { useEffect, useMemo, useState } from "react";
import { pricing } from "@content/pricing";
import { resultsCopy } from "@content/quiz";
import { buildPlan, buildProjection, goalLabel, type Answers } from "@/lib/plan";
import { PixelEvent, track } from "@/lib/analytics";

const DEADLINE_KEY = "pf_offer_deadline";

/** Results + Founding Member paywall — the conversion moment. */
export default function Paywall({
  sessionId,
  answers,
  email,
  paymentsEnabled,
}: {
  sessionId: string;
  answers: Answers;
  email?: string;
  paymentsEnabled: boolean;
}) {
  const plan = useMemo(() => buildPlan(answers), [answers]);
  const projection = useMemo(() => buildProjection(answers), [answers]);
  const goal = useMemo(() => goalLabel(answers), [answers]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const remaining = useCountdown();

  // CompleteQuiz fires once we reach results.
  useEffect(() => {
    track(PixelEvent.CompleteQuiz, { goal: goal ?? undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const seatsPct = Math.min(
    100,
    Math.round((pricing.foundingSeatsClaimed / pricing.foundingSeatsTotal) * 100),
  );

  async function startPurchase() {
    if (!paymentsEnabled || loading) return;
    setError(null);
    setLoading(true);
    track(PixelEvent.InitiateCheckout, {
      value: pricing.founding.amount / 100,
      currency: pricing.currency,
      content_name: pricing.product.name,
    });

    const { purchaseFounding } = await import("@/lib/revenuecat");
    const outcome = await purchaseFounding({ appUserId: sessionId, email });

    if (outcome.status === "cancelled") {
      setLoading(false);
      return;
    }
    if (outcome.status === "error" || !outcome.entitled) {
      setError(outcome.error || "Couldn't complete your purchase. Please try again.");
      setLoading(false);
      return;
    }

    // Record the purchase so the thank-you page reflects it immediately. The
    // RevenueCat webhook (/api/rc/webhook) remains the source of truth.
    try {
      await fetch("/api/rc/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          id: sessionId,
          transaction_id: outcome.transactionId,
          amount: outcome.amount,
          currency: outcome.currency,
        }),
      });
    } catch {
      /* non-fatal */
    }

    window.location.href = `/thank-you?sid=${encodeURIComponent(sessionId)}&rc=1`;
  }

  return (
    <div className="animate-fade-up">
      <p className="eyebrow text-center">{resultsCopy.eyebrow}</p>
      <h1 className="mt-2 text-center text-3xl font-semibold sm:text-4xl">
        {resultsCopy.headline}
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft text-pretty">
        {resultsCopy.subhead}
      </p>

      {/* Projection visual */}
      <div className="card mt-8 p-6">
        <h2 className="font-serif text-lg text-ink">{resultsCopy.projection.title}</h2>
        <div className="mt-4 space-y-4">
          <ProjectionBar
            label={resultsCopy.projection.todayLabel}
            value={projection.today}
            tone="muted"
          />
          <ProjectionBar
            label={resultsCopy.projection.goalLabel}
            value={projection.projected}
            tone="bright"
          />
        </div>
        <p className="mt-3 text-xs text-ink-faint">{resultsCopy.projection.footnote}</p>
      </div>

      {/* Plan card */}
      <div className="card mt-5 p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-lg text-ink">{resultsCopy.planTitle}</h2>
          <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-medium text-sage-600">
            {plan.totalMinutes} min
          </span>
        </div>
        {goal && (
          <p className="mt-1 text-sm text-ink-soft">
            Centered on your goal: <span className="font-medium text-ink">{goal}</span>
          </p>
        )}
        <ul className="mt-4 space-y-2.5">
          {plan.items.map((item) => (
            <li key={item.name} className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-600">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="flex-1 text-sm text-ink">{item.name}</span>
              <span className="text-xs text-ink-faint">{item.minutes} min</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-sage-50 px-4 py-2.5 text-sm text-sage-600">
          {plan.focus}
        </p>
      </div>

      {/* Offer */}
      <div className="relative mt-6 overflow-hidden rounded-3xl border border-sage-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sage-100/60 blur-2xl" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-sage-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Founding Member
          </span>
          <Countdown remaining={remaining} />
        </div>

        <h2 className="mt-4 font-serif text-2xl text-ink">{resultsCopy.offerHeading}</h2>
        <p className="mt-1 text-sm text-ink-soft">{resultsCopy.offerSub}</p>

        <div className="mt-5 flex items-end gap-3">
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

        <ul className="mt-5 space-y-2">
          {pricing.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-sm text-ink">
              <span className="mt-0.5 text-sage-500" aria-hidden="true">✓</span>
              {perk}
            </li>
          ))}
        </ul>

        {/* Scarcity */}
        <div className="mt-6">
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
          onClick={startPurchase}
          disabled={!paymentsEnabled || loading}
          className="btn-primary btn-lg mt-6 w-full"
        >
          {loading ? resultsCopy.ctaProcessing : resultsCopy.ctaLabel}
        </button>

        {error && <p className="mt-2 text-center text-sm text-blush-700">{error}</p>}

        {!paymentsEnabled ? (
          <p className="mt-3 text-center text-xs text-ink-faint">
            {resultsCopy.ctaDisabledNote}
          </p>
        ) : (
          <p className="mt-3 text-center text-xs text-ink-faint">{resultsCopy.secureNote}</p>
        )}
        <p className="mt-2 text-center text-xs text-ink-faint">{pricing.guarantee}</p>
      </div>
    </div>
  );
}

function ProjectionBar({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "muted" | "bright";
}) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), 120);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-ink-soft">{label}</span>
        <span className="font-medium text-ink">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-cream-200">
        <div
          className={`h-full rounded-full transition-[width] duration-1000 ease-out ${
            tone === "bright"
              ? "bg-sage-500"
              : "bg-sage-200"
          }`}
          style={{ width: `${w}%` }}
        />
      </div>
    </div>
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

/** Rolling per-visitor countdown persisted in localStorage. */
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
