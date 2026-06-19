import { Suspense } from "react";
import type { Metadata } from "next";
import Quiz from "@/components/quiz/Quiz";
import { isRevenueCatEnabled } from "@/lib/env";

// Render per-request so isRevenueCatEnabled() reflects runtime env (not build-time).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your 60-second reset quiz",
  description:
    "Answer a few quick questions and get a personalized reset plan for how you feel.",
  // Keep the funnel out of search engines.
  robots: { index: false, follow: false },
};

export default function QuizPage() {
  // Whether RevenueCat Web Billing is available (decided server-side, passed down).
  const paymentsEnabled = isRevenueCatEnabled();

  return (
    <Suspense
      fallback={
        <div className="grid min-h-[100dvh] place-items-center text-ink-faint">
          Loading…
        </div>
      }
    >
      <Quiz paymentsEnabled={paymentsEnabled} />
    </Suspense>
  );
}
