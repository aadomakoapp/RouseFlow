import { socialProof as s } from "@content/site";

/** Social proof — testimonial cards. */
export default function SocialProof() {
  return (
    <section className="section wash-blush">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">{s.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{s.title}</h2>
          <p className="mt-3 text-sm text-ink-faint">{s.disclaimer}</p>
        </div>

        {/* Testimonials */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {s.testimonials.map((t) => (
            <figure key={t.name} className="card flex h-full flex-col p-7">
              <Stars />
              <blockquote className="mt-4 flex-1 text-ink text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.image}
                  alt={`Portrait of ${t.name.split(",")[0]}`}
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-ink/10"
                />
                <span className="text-sm">
                  <span className="font-medium text-ink">{t.name}</span>
                  <span className="block text-xs text-ink-faint">{t.tag}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold-400" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.9 5 21.4l1.4-6.8L1.3 9.9l6.9-.8L12 2z" />
        </svg>
      ))}
    </div>
  );
}
