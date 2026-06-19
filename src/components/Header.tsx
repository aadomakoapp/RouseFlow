import Logo from "./Logo";
import CTAButton from "./CTAButton";
import { nav } from "@content/site";

/** Sticky header — logo, minimal nav, contrasting founding-offer CTA. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.06] bg-cream-50/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <CTAButton href={nav.ctaHref} className="!px-5 !py-2.5 text-sm">
          {nav.ctaLabel}
        </CTAButton>
      </div>
    </header>
  );
}
