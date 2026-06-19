import { Suspense } from "react";
import type { Metadata } from "next";
import SlimHeader from "@/components/SlimHeader";
import ThankYou from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "You're in! Welcome to Rouse",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <SlimHeader showCta={false} />
      <Suspense
        fallback={
          <div className="grid min-h-[60vh] place-items-center text-ink-faint">Loading…</div>
        }
      >
        <ThankYou />
      </Suspense>
    </>
  );
}
