"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { research } from "@content/site";

/**
 * Section 7 — "Backed by research" evidence carousel.
 *
 * One slide per view: a hero stat, a plain-language benefit, and a clickable
 * citation that opens in a new tab. Native scroll-snap powers swipe on mobile;
 * arrows + dots drive it on desktop. A gentle ping-pong auto-advance (~6s)
 * pauses on hover / focus / touch and stays off for reduced-motion users.
 */
const AUTO_ADVANCE_MS = 6000;

export default function ResearchCarousel() {
  const slides = research.slides;
  const count = slides.length;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  // Refs let the interval read the latest state without re-subscribing.
  const activeRef = useRef(0);
  const dirRef = useRef(1);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const rafRef = useRef(0);

  const scrollToIndex = useCallback(
    (index: number, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(count - 1, index));
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: smooth && !reducedRef.current ? "smooth" : "auto",
      });
    },
    [count],
  );

  // Keep the active index in sync as the visitor scrolls / swipes.
  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const track = trackRef.current;
      if (!track) return;
      const index = Math.round(track.scrollLeft / track.clientWidth);
      const clamped = Math.max(0, Math.min(count - 1, index));
      activeRef.current = clamped;
      setActive(clamped);
    });
  }, [count]);

  // Track the reduced-motion preference.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedRef.current = mq.matches;
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Gentle auto-advance (ping-pong) — paused on interaction / reduced motion / hidden tab.
  useEffect(() => {
    if (count <= 1) return;
    const id = window.setInterval(() => {
      if (pausedRef.current || reducedRef.current || document.hidden) return;
      let dir = dirRef.current;
      let next = activeRef.current + dir;
      if (next > count - 1) {
        dir = -1;
        next = count - 2;
      } else if (next < 0) {
        dir = 1;
        next = 1;
      }
      dirRef.current = dir;
      scrollToIndex(next);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [count, scrollToIndex]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);
  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(active - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(active + 1);
    }
  };

  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label={research.title}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onKeyDown={onKeyDown}
    >
      <div className="relative mx-auto max-w-4xl">
        {/* Prev / next arrows (desktop) */}
        <Arrow
          direction="prev"
          onClick={() => scrollToIndex(active - 1)}
          disabled={active === 0}
        />
        <Arrow
          direction="next"
          onClick={() => scrollToIndex(active + 1)}
          disabled={active === count - 1}
        />

        {/* Scroll-snap track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {slides.map((slide, i) => (
            <div
              key={slide.href}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== active}
              className="min-w-full shrink-0 snap-center px-1"
            >
              <article className="card mx-auto flex min-h-[20rem] max-w-2xl flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[22rem] sm:px-12 sm:py-12">
                <span
                  aria-hidden="true"
                  className="mb-6 block h-1 w-10 rounded-full bg-gold-400/80"
                />
                <p className="bg-gradient-to-br from-sage-700 via-sage-600 to-blush-600 bg-clip-text pb-1 font-serif text-4xl font-semibold leading-tight text-transparent text-balance sm:text-5xl">
                  {slide.stat}
                </p>
                <p className="mt-5 max-w-xl text-lg text-ink-soft text-pretty sm:text-xl">
                  {slide.benefit}
                </p>
                <a
                  href={slide.href}
                  target="_blank"
                  rel="noopener nofollow"
                  tabIndex={i === active ? 0 : -1}
                  className="mt-8 inline-flex items-center gap-1 text-xs font-medium text-ink-faint underline-offset-4 transition-colors hover:text-sage-700 hover:underline focus-visible:text-sage-700"
                >
                  Source: {slide.source}
                  <span aria-hidden="true">{" \u2192"}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-sage-600" : "w-2 bg-sage-200 hover:bg-sage-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function Arrow({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? "Previous slide" : "Next slide"}
      className={`absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-white/90 text-ink-soft shadow-card backdrop-blur-sm transition hover:text-sage-700 hover:shadow-soft disabled:pointer-events-none disabled:opacity-0 sm:grid ${
        isPrev ? "left-0" : "right-0"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={isPrev ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
