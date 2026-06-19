"use client";

import { useState } from "react";
import Link from "next/link";
import { checkIn } from "@content/site";

type Stage = "mood" | "cause" | "result";

/**
 * Interactive hero check-in. The visitor taps how they feel + why, and the
 * recommended routine name changes to match — proving "Rouse picks for you"
 * before they commit. "Start free" routes into the full quiz funnel.
 */
export default function HeroCheckIn() {
  const [stage, setStage] = useState<Stage>("mood");
  const [mood, setMood] = useState<string | null>(null);
  const [cause, setCause] = useState<string | null>(null);

  const routine =
    (cause && checkIn.routines[cause]) || checkIn.routines.unsure;

  function reset() {
    setMood(null);
    setCause(null);
    setStage("mood");
  }

  const stepNum = stage === "mood" ? 1 : stage === "cause" ? 2 : 3;

  return (
    <div className="rounded-3xl border border-ink/[0.06] bg-white/90 p-5 shadow-card backdrop-blur-sm sm:p-6">
      {/* tiny framing eyebrow + progress */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blush-700">
          Your 5-second check-in
        </span>
        <span className="flex items-center gap-1" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                n <= stepNum ? "w-4 bg-sage-500" : "w-1.5 bg-sage-200"
              }`}
            />
          ))}
        </span>
      </div>

      {stage === "mood" && (
        <div className="animate-fade-up">
          <p className="font-serif text-lg text-ink">{checkIn.prompt1}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {checkIn.moods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMood(m.id);
                  setStage("cause");
                }}
                aria-pressed={mood === m.id}
                className="flex flex-col items-center gap-1 rounded-2xl border-2 border-transparent bg-cream-50 px-2 py-3 text-center transition-all hover:border-sage-300 hover:bg-sage-50"
              >
                <span className="text-2xl" aria-hidden="true">
                  {m.emoji}
                </span>
                <span className="text-xs font-medium text-ink">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === "cause" && (
        <div className="animate-fade-up">
          <p className="font-serif text-lg text-ink">{checkIn.prompt2}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {checkIn.causes.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCause(c.id);
                  setStage("result");
                }}
                className="rounded-full border-2 border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition-all hover:border-sage-400 hover:bg-sage-50"
              >
                {c.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStage("mood")}
            className="mt-3 text-xs font-medium text-ink-faint hover:text-ink-soft"
          >
            ← Back
          </button>
        </div>
      )}

      {stage === "result" && (
        <div className="animate-fade-up">
          <p className="text-sm text-ink-soft">{checkIn.resultLead}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-serif text-xl font-semibold text-sage-700">
              {routine}
            </span>
            <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-xs font-semibold text-sage-600">
              {checkIn.duration}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium text-ink">{checkIn.resultSteps}</p>
          <Link href="/quiz" className="btn-primary btn-lg mt-4 w-full">
            {checkIn.cta} →
          </Link>
          <button
            type="button"
            onClick={reset}
            className="mx-auto mt-3 block text-xs font-medium text-ink-faint hover:text-ink-soft"
          >
            {checkIn.restart}
          </button>
        </div>
      )}
    </div>
  );
}
