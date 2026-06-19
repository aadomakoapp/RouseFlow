"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  steps,
  TOTAL_STEPS,
  type ChoiceStep,
  type EmailStep,
  type InfoStep,
  type LoadingStep,
  type ScaleStep,
} from "@content/quiz";
import { getSessionId } from "@/lib/session";
import { getStoredAttribution } from "@/lib/attribution";
import { goalLabel } from "@/lib/plan";
import { PixelEvent, track } from "@/lib/analytics";
import QuizProgress from "./QuizProgress";
import Paywall from "./Paywall";

type AnswerValue = string | string[];
type AnswerMap = Record<string, AnswerValue>;

const STORAGE_KEY = "pf_quiz";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RESULTS_INDEX = steps.findIndex((s) => s.kind === "results");

export default function Quiz({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const searchParams = useSearchParams();

  const [sid, setSid] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [email, setEmail] = useState("");
  const startedRef = useRef(false);

  // --- init: session id, restore state, StartQuiz, create lead row ---
  useEffect(() => {
    const id = getSessionId();
    setSid(id);

    let restored: AnswerMap = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { answers?: AnswerMap; email?: string };
        if (saved.answers) {
          restored = saved.answers;
          setAnswers(saved.answers);
        }
        if (saved.email) setEmail(saved.email);
      }
    } catch {
      /* ignore */
    }

    // Return-from-cancelled-checkout jumps straight back to the paywall.
    if (searchParams.get("checkout") === "cancelled" && RESULTS_INDEX >= 0) {
      setIndex(RESULTS_INDEX);
    }

    if (!startedRef.current) {
      startedRef.current = true;
      track(PixelEvent.StartQuiz);
      void saveProgress(id, restored, { status: "started", max_step: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- persist locally so refresh / back keeps answers ---
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, email }));
    } catch {
      /* ignore */
    }
  }, [answers, email]);

  // --- send progress to the data store ---
  async function saveProgress(
    id: string,
    ans: AnswerMap,
    extra: Record<string, unknown>,
  ) {
    if (!id) return;
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          id,
          total_steps: TOTAL_STEPS,
          answers: ans,
          goal: goalLabel(ans),
          attribution: getStoredAttribution(),
          ...extra,
        }),
      });
    } catch {
      /* network errors are non-fatal for the UX */
    }
  }

  function goTo(next: number, ans: AnswerMap = answers, extra: Record<string, unknown> = {}) {
    const clamped = Math.max(0, Math.min(steps.length - 1, next));
    setIndex(clamped);
    void saveProgress(sid, ans, { max_step: clamped, ...extra });
  }

  // --- answer handlers ---
  function selectSingle(stepId: string, optionId: string) {
    const next = { ...answers, [stepId]: optionId };
    setAnswers(next);
    // brief highlight, then auto-advance
    window.setTimeout(() => goTo(index + 1, next), 230);
  }

  function toggleMulti(step: ChoiceStep, optionId: string) {
    const current = (answers[step.id] as string[]) || [];
    let nextArr: string[];
    if (optionId === step.exclusiveOptionId) {
      nextArr = current.includes(optionId) ? [] : [optionId];
    } else {
      const withoutExclusive = current.filter((x) => x !== step.exclusiveOptionId);
      nextArr = withoutExclusive.includes(optionId)
        ? withoutExclusive.filter((x) => x !== optionId)
        : [...withoutExclusive, optionId];
    }
    setAnswers({ ...answers, [step.id]: nextArr });
  }

  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError(null);
    setSubmitting(true);
    track(PixelEvent.Lead, { content_name: "quiz", goal: goalLabel(answers) ?? undefined });
    await saveProgress(sid, answers, { email: value, status: "lead", max_step: index });
    setSubmitting(false);
    goTo(index + 1, answers);
  }

  const step = steps[index];
  const isResults = step.kind === "results";
  const percent = RESULTS_INDEX > 0 ? Math.min(100, (index / RESULTS_INDEX) * 100) : 100;

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <div className="wash-blush pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {!isResults && (
        <QuizProgress
          percent={percent}
          stepLabel={`Step ${index + 1} of ${RESULTS_INDEX + 1}`}
          canBack={index > 0}
          onBack={() => goTo(index - 1)}
        />
      )}

      <main id="main" className="container-narrow flex flex-1 flex-col justify-center py-8">
        {/* key forces remount so each screen replays its entrance animation */}
        <div key={index} className="animate-fade-up">
          {step.kind === "scale" && (
            <ScaleScreen
              step={step}
              value={answers[step.id] as string | undefined}
              onSelect={(opt) => selectSingle(step.id, opt)}
            />
          )}

          {step.kind === "single" && (
            <SingleScreen
              step={step}
              value={answers[step.id] as string | undefined}
              onSelect={(opt) => selectSingle(step.id, opt)}
            />
          )}

          {step.kind === "multi" && (
            <MultiScreen
              step={step}
              value={(answers[step.id] as string[]) || []}
              onToggle={(opt) => toggleMulti(step, opt)}
              onContinue={() => goTo(index + 1)}
            />
          )}

          {step.kind === "info" && (
            <InfoScreen step={step} onContinue={() => goTo(index + 1)} />
          )}

          {step.kind === "loading" && (
            <LoadingScreen step={step} onDone={() => goTo(index + 1)} />
          )}

          {step.kind === "email" && (
            <EmailScreen
              step={step}
              email={email}
              setEmail={setEmail}
              error={emailError}
              submitting={submitting}
              onSubmit={submitEmail}
            />
          )}

          {step.kind === "results" && (
            <Paywall
              sessionId={sid}
              answers={answers}
              email={email}
              paymentsEnabled={paymentsEnabled}
            />
          )}
        </div>
      </main>
    </div>
  );
}

/* =========================================================================
   Screen components
   ========================================================================= */

function QuestionHeading({ question, subtext }: { question: string; subtext?: string }) {
  return (
    <div className="mb-7 text-center">
      <h1 className="text-2xl font-semibold sm:text-3xl text-balance">{question}</h1>
      {subtext && <p className="mt-2 text-ink-soft">{subtext}</p>}
    </div>
  );
}

function OptionCard({
  label,
  hint,
  glyph,
  selected,
  multi,
  onClick,
}: {
  label: string;
  hint?: string;
  glyph?: string;
  selected: boolean;
  multi?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex w-full items-center gap-4 rounded-2xl border-2 bg-white/85 p-4 text-left transition-all duration-150 hover:border-sage-300 hover:shadow-card ${
        selected ? "border-sage-500 bg-sage-50 shadow-card" : "border-transparent"
      }`}
    >
      {glyph && (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cream-100 text-xl">
          {glyph}
        </span>
      )}
      <span className="flex-1">
        <span className="block font-medium text-ink">{label}</span>
        {hint && <span className="mt-0.5 block text-sm text-ink-faint">{hint}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`grid h-6 w-6 shrink-0 place-items-center border-2 transition-colors ${
          multi ? "rounded-md" : "rounded-full"
        } ${selected ? "border-sage-500 bg-sage-500 text-white" : "border-ink/20 text-transparent"}`}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

function ScaleScreen({
  step,
  value,
  onSelect,
}: {
  step: ScaleStep;
  value?: string;
  onSelect: (opt: string) => void;
}) {
  return (
    <div>
      <QuestionHeading question={step.question} subtext={step.subtext} />
      <div className="space-y-3">
        {step.options.map((o) => (
          <OptionCard
            key={o.id}
            label={o.label}
            hint={o.hint}
            glyph={o.glyph}
            selected={value === o.id}
            onClick={() => onSelect(o.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SingleScreen({
  step,
  value,
  onSelect,
}: {
  step: ChoiceStep;
  value?: string;
  onSelect: (opt: string) => void;
}) {
  return (
    <div>
      <QuestionHeading question={step.question} subtext={step.subtext} />
      <div className="space-y-3">
        {step.options.map((o) => (
          <OptionCard
            key={o.id}
            label={o.label}
            hint={o.hint}
            glyph={o.glyph}
            selected={value === o.id}
            onClick={() => onSelect(o.id)}
          />
        ))}
      </div>
    </div>
  );
}

function MultiScreen({
  step,
  value,
  onToggle,
  onContinue,
}: {
  step: ChoiceStep;
  value: string[];
  onToggle: (opt: string) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <QuestionHeading question={step.question} subtext={step.subtext} />
      <div className="space-y-3">
        {step.options.map((o) => (
          <OptionCard
            key={o.id}
            label={o.label}
            hint={o.hint}
            glyph={o.glyph}
            multi
            selected={value.includes(o.id)}
            onClick={() => onToggle(o.id)}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onContinue}
        disabled={value.length === 0}
        className="btn-primary mt-7 w-full"
      >
        Continue
      </button>
    </div>
  );
}

function InfoScreen({ step, onContinue }: { step: InfoStep; onContinue: () => void }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-sage-300 to-sage-500">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white" aria-hidden="true">
          <path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6 6l-1.5-1.5M18 6l1.5-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      </div>
      {step.eyebrow && <p className="eyebrow">{step.eyebrow}</p>}
      <h1 className="mt-2 text-2xl font-semibold sm:text-3xl text-balance">{step.headline}</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-soft text-pretty">{step.body}</p>
      {step.stat && (
        <div className="mx-auto mt-6 inline-flex flex-col rounded-2xl bg-white/85 px-6 py-4 shadow-card">
          <span className="font-serif text-3xl font-semibold text-sage-600">{step.stat.value}</span>
          <span className="text-sm text-ink-soft">{step.stat.label}</span>
        </div>
      )}
      <button type="button" onClick={onContinue} className="btn-primary mt-8 w-full sm:w-auto sm:px-12">
        {step.cta}
      </button>
    </div>
  );
}

function LoadingScreen({ step, onDone }: { step: LoadingStep; onDone: () => void }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done < step.checklist.length) {
      const t = window.setTimeout(() => setDone((d) => d + 1), 620);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(onDone, 650);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const pct = Math.round((done / step.checklist.length) * 100);

  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold sm:text-3xl text-balance">{step.headline}</h1>

      <div className="relative mx-auto mt-8 grid h-28 w-28 place-items-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#DBE7E0" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#52786A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 44}
            strokeDashoffset={2 * Math.PI * 44 * (1 - pct / 100)}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>
        <span className="font-serif text-2xl font-semibold text-sage-600 tabular-nums">{pct}%</span>
      </div>

      <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left" aria-live="polite">
        {step.checklist.map((item, i) => {
          const isDone = i < done;
          const isActive = i === done;
          return (
            <li
              key={item}
              className={`flex items-center gap-3 transition-opacity ${
                isDone || isActive ? "opacity-100" : "opacity-40"
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                  isDone ? "bg-sage-400 text-white" : "bg-cream-200 text-ink-faint"
                }`}
              >
                {isDone ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : isActive ? (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blush-400" />
                ) : null}
              </span>
              <span className="text-sm text-ink">{item}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function EmailScreen({
  step,
  email,
  setEmail,
  error,
  submitting,
  onSubmit,
}: {
  step: EmailStep;
  email: string;
  setEmail: (v: string) => void;
  error: string | null;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="mx-auto max-w-md text-center">
      <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-sage-400 to-sage-600 text-white">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <h1 className="text-2xl font-semibold sm:text-3xl text-balance">{step.headline}</h1>
      <p className="mt-3 text-ink-soft text-pretty">{step.subtext}</p>

      <form onSubmit={onSubmit} className="mt-7 space-y-3" noValidate>
        <label htmlFor="quiz-email" className="sr-only">
          Email address
        </label>
        <input
          id="quiz-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={step.placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "quiz-email-error" : undefined}
          className="w-full rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 text-center text-lg text-ink outline-none transition-colors focus:border-sage-500"
        />
        {error && (
          <p id="quiz-email-error" className="text-sm text-blush-700" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting} className="btn-primary btn-lg w-full">
          {submitting ? "Saving…" : step.cta}
        </button>
      </form>
      <p className="mt-4 text-xs text-ink-faint">{step.privacyNote}</p>
    </div>
  );
}
