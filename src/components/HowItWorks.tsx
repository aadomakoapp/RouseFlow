import CTAButton from "./CTAButton";
import { howItWorks as h } from "@content/site";

/** How it works — Check in → Get your reset → It learns and keeps you consistent. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section scroll-mt-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">{h.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{h.title}</h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {h.steps.map((step) => (
            <li key={step.number} className="relative">
              <div className="card h-full p-7">
                <span className="font-serif text-4xl font-semibold text-blush-400">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif text-xl text-ink">{step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {h.microcopy && (
          <p className="mx-auto mt-7 flex w-fit items-center gap-2 rounded-full bg-sage-50 px-4 py-2 text-sm font-medium text-sage-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {h.microcopy}
          </p>
        )}

        <div className="mt-9 text-center">
          <CTAButton large>Start my reset</CTAButton>
        </div>
      </div>
    </section>
  );
}
