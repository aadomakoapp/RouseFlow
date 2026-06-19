import CTAButton from "./CTAButton";
import { benefits } from "@content/site";

/** Three benefit cards, each with a CTA into the quiz. */
export default function BenefitCards() {
  return (
    <section id="benefits" className="section wash-sage scroll-mt-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">{benefits.eyebrow}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{benefits.title}</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.cards.map((card, i) => (
            <article
              key={card.title}
              className="card flex flex-col p-7 transition-transform hover:-translate-y-1"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sage-100 to-sage-200 text-sage-600">
                <BenefitIcon name={card.icon} />
              </span>
              <h3 className="mt-5 font-serif text-xl text-ink">{card.title}</h3>
              <p className="mt-2 flex-1 text-ink-soft">{card.text}</p>
              <CTAButton variant="secondary" className="mt-6 self-start text-sm">
                {card.cta} →
              </CTAButton>
              <span className="sr-only">Benefit {i + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitIcon({ name }: { name: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "body") {
    return (
      <svg {...common}>
        <circle cx="12" cy="5" r="2.2" />
        <path d="M5 11l4-1h6l4 1M12 10v6M9 21l3-5 3 5" />
      </svg>
    );
  }
  if (name === "calm") {
    return (
      <svg {...common}>
        <path d="M3 12h4l2-3 3 6 2-4 2 1h5" />
      </svg>
    );
  }
  // face (default)
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 10h.01M15 10h.01M9 15c1.5 1.5 4.5 1.5 6 0" />
    </svg>
  );
}
