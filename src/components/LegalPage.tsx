import SlimHeader from "./SlimHeader";
import Footer from "./Footer";
import type { LegalDoc } from "@content/legal";

/** Renders a structured legal document (Privacy / Terms) with readable prose. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <SlimHeader />
      <main id="main" className="section">
        <article className="container-narrow">
          <p className="text-sm text-ink-faint">{doc.lastUpdated}</p>
          <h1 className="mt-2 text-4xl font-semibold">{doc.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft text-pretty">{doc.intro}</p>

          <div className="mt-10 space-y-8">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-xl text-ink">{section.heading}</h2>
                <div className="mt-2 space-y-3">
                  {section.body.map((p, i) => (
                    <p key={i} className="leading-relaxed text-ink-soft text-pretty">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
