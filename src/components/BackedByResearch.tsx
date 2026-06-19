import { research } from "@content/site";
import ResearchCarousel from "./ResearchCarousel";

/**
 * Section 7 — "Backed by research." The heading + disclaimer stay
 * server-rendered; only the carousel below is interactive (client).
 */
export default function BackedByResearch() {
  return (
    <section id="research" className="section wash-sage scroll-mt-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">{research.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{research.title}</h2>
          <p className="mt-3 text-lg text-ink-soft text-pretty">{research.subtitle}</p>
        </div>

        <div className="mt-12">
          <ResearchCarousel />
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-faint text-pretty">
          {research.disclaimer}
        </p>
      </div>
    </section>
  );
}
