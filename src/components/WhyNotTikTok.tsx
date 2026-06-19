import { whyNotTikTok as t } from "@content/site";

/** Section 6 — the differentiator, as a green band (luvly-style). */
export default function WhyNotTikTok() {
  return (
    <section className="section">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-3xl bg-sage-500 px-7 py-14 text-center text-white shadow-soft sm:px-12">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-white/[0.07] blur-2xl" aria-hidden="true" />

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-white sm:text-4xl">
            {t.title}
          </h2>

          <div className="mx-auto mt-5 max-w-xl space-y-3 text-lg leading-relaxed text-white/90 text-pretty">
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <p className="mt-7 font-serif text-2xl font-semibold text-white sm:text-[1.75rem]">
            {t.punch}
          </p>
        </div>
      </div>
    </section>
  );
}
