import { featureSection as f } from "@content/site";

/** "All your morning reset rituals in one app" — bullets + product mockup. */
export default function FeatureSection() {
  return (
    <section className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        {/* Mockup placeholder */}
        <div className="order-2 lg:order-1">
          <PhoneMockup caption={f.mockupCaption} />
        </div>

        {/* Copy + bullets */}
        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-3">{f.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{f.title}</h2>
          <p className="mt-4 text-lg text-ink-soft text-pretty">{f.body}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {f.bullets.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-serif text-lg text-ink">{b.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A stylized phone frame as a lightweight product mockup placeholder. */
function PhoneMockup({ caption }: { caption: string }) {
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="relative rounded-[2.5rem] border-[10px] border-ink/90 bg-cream-50 p-3 shadow-soft">
        <div className="rounded-[1.6rem] bg-gradient-to-b from-cream-50 to-sage-50 p-5">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/15" />
          <p className="text-xs font-semibold uppercase tracking-wider text-blush-700">
            Good morning ☀️
          </p>
          <p className="mt-1 font-serif text-lg text-ink">How puffy today?</p>
          <div className="mt-3 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={`grid h-9 flex-1 place-items-center rounded-lg text-sm font-medium ${
                  n === 3 ? "bg-sage-500 text-white" : "bg-white text-ink-soft"
                }`}
              >
                {n}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-white p-3 shadow-sm">
            <p className="text-xs text-ink-faint">Today&apos;s reset</p>
            <p className="font-serif text-ink">5-min Face + Breath</p>
            <div className="mt-2 h-2 rounded-full bg-sage-100">
              <div className="h-2 w-2/3 rounded-full bg-sage-400" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {["Face", "Body", "Breath"].map((t) => (
              <div key={t} className="rounded-lg bg-white py-2 text-xs text-ink-soft shadow-sm">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-ink-faint">{caption}</p>
    </div>
  );
}
