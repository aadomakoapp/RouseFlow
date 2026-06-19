"use client";

import { useEffect, useState } from "react";

/**
 * Rotating hero illustration — cross-fades through a diverse cast (women, men,
 * a younger reader) so the ritual reads as "for everyone," not women-only.
 * Auto-advances unless the visitor prefers reduced motion; dots allow manual
 * control.
 */
const SLIDES = [
  {
    src: "/illustrations/hero-meditating.svg",
    alt: "A woman taking a calm moment to reset",
    label: "Her reset",
  },
  {
    src: "/illustrations/man-running.svg",
    alt: "A man moving his body to feel lighter",
    label: "His reset",
  },
  {
    src: "/illustrations/active.svg",
    alt: "A woman feeling energized after a reset",
    label: "Feel-good energy",
  },
  {
    src: "/illustrations/studying.svg",
    alt: "A teen taking a quiet moment for themselves",
    label: "The whole family",
  },
];

const INTERVAL_MS = 3400;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActive((n) => (n + 1) % SLIDES.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* soft layered halos for depth */}
      <div className="absolute inset-6 rounded-full bg-sage-100/70 blur-2xl" aria-hidden="true" />
      <div
        className="absolute -right-2 top-6 h-24 w-24 animate-float rounded-full bg-blush-200/60 blur-xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-2 left-2 h-28 w-28 animate-float rounded-full bg-sage-200/60 blur-xl [animation-delay:1.5s]"
        aria-hidden="true"
      />

      {/* Cross-fading stack */}
      <div className="relative z-10 h-full w-full">
        {SLIDES.map((slide, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src}
            src={slide.src}
            alt={i === active ? slide.alt : ""}
            aria-hidden={i !== active}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-contain p-2 transition-all duration-700 ease-out ${
              i === active
                ? "scale-100 opacity-100 blur-0"
                : "pointer-events-none scale-95 opacity-0 blur-[1px]"
            }`}
          />
        ))}
      </div>

      {/* Dots — manual control */}
      <div className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show: ${slide.label}`}
            aria-current={i === active}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-5 bg-sage-500" : "w-2 bg-sage-200 hover:bg-sage-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
