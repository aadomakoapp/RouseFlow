"use client";

import Logo from "@/components/Logo";

/** Sticky quiz header: back button, brand mark, and a persistent progress bar. */
export default function QuizProgress({
  percent,
  stepLabel,
  canBack,
  onBack,
}: {
  percent: number;
  stepLabel: string;
  canBack: boolean;
  onBack: () => void;
}) {
  return (
    <div className="sticky top-0 z-30 bg-cream-50/85 backdrop-blur-md">
      <div className="container-narrow flex items-center gap-3 py-3">
        <button
          type="button"
          onClick={onBack}
          disabled={!canBack}
          aria-label="Go back to the previous question"
          className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors enabled:hover:bg-white disabled:opacity-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex-1">
          <div
            className="h-2 overflow-hidden rounded-full bg-sage-100"
            role="progressbar"
            aria-valuenow={Math.round(percent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Quiz progress: ${stepLabel}`}
          >
            <div
              className="h-full rounded-full bg-sage-500 transition-[width] duration-500 ease-out"
              style={{ width: `${Math.max(4, percent)}%` }}
            />
          </div>
        </div>

        <Logo className="hidden sm:inline-flex [&>span:last-child]:hidden" />
      </div>
    </div>
  );
}
