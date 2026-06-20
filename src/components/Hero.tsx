import Link from "next/link";
import HeroCheckIn from "./HeroCheckIn";
import HeroCarousel from "./HeroCarousel";
import Fireflies from "./Fireflies";
import { hero, launch } from "@content/site";

/**
 * Hero — luvly-style two-column: headline + subhead + coral ✨ accent + an
 * interactive check-in card on the left; a rotating, inclusive illustration
 * on the right. The check-in card carries the primary action.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div className="wash-blush absolute inset-0 z-0" aria-hidden="true" />
      {/* Calming ambient light-motes drifting behind the hero content. */}
      <Fireflies className="absolute inset-0 z-0" />
      <div className="relative z-10 container-page grid items-center gap-8 pb-12 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-20 lg:pt-16">
        {/* Copy + interactive check-in */}
        <div className="max-w-xl animate-fade-up">
          {/* Launch-date anchor — sets a concrete expectation up front. */}
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1.5 text-xs font-semibold text-sage-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {launch.badge}
          </p>
          <h1 className="font-serif text-[2.4rem] font-bold leading-[1.07] text-ink sm:text-5xl lg:text-[3.3rem]">
            {hero.headline}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft text-pretty">
            {hero.subhead}
          </p>

          {/* Coral sparkle accent line (luvly signature) */}
          <p className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blush-700">
            <span aria-hidden="true">✨</span>
            {hero.eyebrow}
            <span aria-hidden="true">✨</span>
          </p>

          <div className="mt-5">
            <HeroCheckIn />
          </div>

          <p className="mt-4 text-sm text-ink-faint">{hero.microcopy}</p>
          <p className="mt-1.5 text-sm">
            <Link href={hero.skipHref} className="font-medium text-ink-soft underline-offset-2 hover:underline">
              {hero.skipLabel} →
            </Link>
          </p>
        </div>

        {/* Visual — rotating, inclusive cast */}
        <div className="relative animate-scale-in lg:pl-4">
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}
