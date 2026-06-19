import { whatsInside as w } from "@content/site";

/** Section 5 — what's actually in a reset + the private before/after feature. */
export default function WhatsInside() {
  return (
    <section id="whats-inside" className="section scroll-mt-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        {/* Copy + checklist */}
        <div className="order-1">
          <p className="eyebrow mb-3">{w.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{w.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{w.intro}</p>
          <ul className="mt-6 space-y-3">
            {w.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-600">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-ink text-pretty">{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl bg-sage-50 px-5 py-4 text-ink-soft text-pretty">
            {w.outro}
          </p>
        </div>

        {/* Private before/after selfie mockup */}
        <div className="order-2">
          <BeforeAfterMock ba={w.beforeAfter} />
        </div>
      </div>
    </section>
  );
}

function BeforeAfterMock({ ba }: { ba: typeof w.beforeAfter }) {
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="relative rounded-[2.5rem] border-[10px] border-ink/90 bg-cream-50 p-3 shadow-soft">
        <div className="rounded-[1.6rem] bg-white p-4">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/15" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blush-700">
              {ba.label}
            </span>
            <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-semibold text-sage-600">
              {ba.privateNote}
            </span>
          </div>
          <p className="mt-1 font-serif text-lg text-ink">{ba.title}</p>

          {/* Sample before / after panels (clearly labelled — not a real photo) */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <SamplePanel
              tag={ba.beforeLabel}
              emoji="😮‍💨"
              className="bg-gradient-to-br from-cream-200 to-blush-100"
            />
            <SamplePanel
              tag={ba.afterLabel}
              emoji="😌"
              className="bg-gradient-to-br from-sage-100 to-sage-200"
            />
          </div>

          <p className="mt-3 text-center text-[11px] text-ink-faint">{ba.sampleNote}</p>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-ink-soft text-pretty">{ba.body}</p>
    </div>
  );
}

function SamplePanel({
  tag,
  emoji,
  className,
}: {
  tag: string;
  emoji: string;
  className: string;
}) {
  return (
    <div className={`relative grid aspect-square place-items-center rounded-xl ${className}`}>
      <span className="text-3xl opacity-80" aria-hidden="true">
        {emoji}
      </span>
      <span className="absolute left-2 top-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-medium text-ink-soft">
        {tag}
      </span>
    </div>
  );
}
