import CTAButton from "./CTAButton";
import { faq } from "@content/site";

/** FAQ — native <details> for zero-JS accessibility + keyboard support. */
export default function FAQ() {
  return (
    <section id="faq" className="section scroll-mt-20">
      <div className="container-narrow">
        <div className="text-center">
          <p className="eyebrow mb-3">{faq.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{faq.title}</h2>
        </div>

        <div className="mt-10 divide-y divide-ink/[0.08] overflow-hidden rounded-2xl border border-ink/[0.06] bg-white/70">
          {faq.items.map((item) => (
            <details key={item.q} className="group px-5 py-1 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-ink marker:content-none">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage-50 text-sage-600 transition-transform group-open:rotate-45"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-10 text-ink-soft text-pretty">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CTAButton large>Start my reset</CTAButton>
        </div>
      </div>
    </section>
  );
}
