"use client";

import { useState } from "react";
import { getStoredAttribution } from "@/lib/attribution";
import { PixelEvent, track } from "@/lib/analytics";
import { waitlist as copy, launch } from "@content/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Low-friction waitlist capture. Posts to /api/waitlist (Supabase). */
export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setState("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: value,
          attribution: getStoredAttribution(),
        }),
      });
      if (!res.ok) throw new Error("request failed");
      track(PixelEvent.Lead, { content_name: "waitlist" });
      setState("done");
    } catch {
      setState("idle");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="waitlist" className="section">
      <div className="container-page">
        <div className="wash-sage relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-sage-200 bg-cream-50 px-6 py-12 text-center shadow-soft sm:px-12 sm:py-14">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-sage-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {launch.badge}
          </p>
          <p className="eyebrow mb-3">{copy.eyebrow}</p>
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl text-balance">
            {copy.title}
          </h2>

          {state === "done" ? (
            <div className="mx-auto mt-6 max-w-md animate-fade-up">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-sage-400 to-sage-600 text-white shadow-soft">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-serif text-xl text-ink">{copy.successTitle}</p>
              <p className="mt-2 text-ink-soft text-pretty">{copy.successBody}</p>
            </div>
          ) : (
            <>
              <p className="mx-auto mt-3 max-w-xl text-ink-soft text-pretty">{copy.sub}</p>

              <form onSubmit={onSubmit} className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "waitlist-error" : undefined}
                  className="w-full flex-1 rounded-full border-2 border-ink/10 bg-white px-5 py-3.5 text-ink outline-none transition-colors focus:border-sage-500"
                />
                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="btn-primary shrink-0 px-7 py-3.5"
                >
                  {state === "submitting" ? "Joining…" : copy.cta}
                </button>
              </form>

              {error && (
                <p id="waitlist-error" className="mt-3 text-sm text-blush-700" role="alert">
                  {error}
                </p>
              )}
              <p className="mt-4 text-xs text-ink-faint">{copy.privacy}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
