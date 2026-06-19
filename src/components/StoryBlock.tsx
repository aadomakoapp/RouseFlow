import { story } from "@content/site";

/**
 * Section 3 — empathy / story block right below the hero.
 *
 * Typographic hierarchy does the work: a small eyebrow, a big serif lead, the
 * symptom words accented in warm coral, and a soft sage highlighter swipe under
 * the key differentiator ("from the inside"). The aside reads as a quiet note.
 */

interface Span {
  phrase: string;
  className: string;
}

/** Wrap any configured phrases inside `text` with their emphasis styles. */
function Emphasized({ text, spans }: { text: string; spans: Span[] }) {
  const active = spans.filter((s) => s.phrase && text.includes(s.phrase));
  if (active.length === 0) return <>{text}</>;
  const escaped = active.map((s) => s.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) => {
        const hit = active.find((s) => s.phrase === part);
        return hit ? (
          <span key={i} className={hit.className}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

export default function StoryBlock() {
  const [lead, pivot, resolution] = story.paragraphs;
  const accentSpans: Span[] = story.accents.map((w) => ({
    phrase: w,
    className: "font-semibold text-blush-600",
  }));

  return (
    <section className="section">
      <div className="container-narrow text-center">
        <p className="eyebrow mb-5">{story.eyebrow}</p>

        {/* Lead — the big serif statement */}
        <p className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug text-ink text-balance sm:text-[2rem] sm:leading-[1.22]">
          {lead}
        </p>

        {/* Pivot — the symptom beat, words accented in coral */}
        <p className="mt-7 text-xl text-ink-soft sm:text-2xl">
          <Emphasized text={pivot} spans={accentSpans} />
        </p>

        {/* Resolution — body with a soft marker on the key phrase */}
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty">
          <Emphasized
            text={resolution}
            spans={[{ phrase: story.emphasis, className: "mark-sage font-semibold text-ink" }]}
          />
        </p>

        {/* Aside — a quiet, hand-written-style note */}
        <p className="mt-9">
          <span className="inline-block rounded-full border border-ink/[0.06] bg-cream-100/70 px-4 py-1.5 font-serif text-sm italic text-ink-faint">
            {story.aside}
          </span>
        </p>
      </div>
    </section>
  );
}
