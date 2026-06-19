import Logo from "./Logo";
import CTAButton from "./CTAButton";

/** Minimal header for non-home pages (legal, thank-you). */
export default function SlimHeader({ showCta = true }: { showCta?: boolean }) {
  return (
    <header className="border-b border-ink/[0.06] bg-cream-50/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />
        {showCta && (
          <CTAButton className="!px-5 !py-2.5 text-sm">Take the quiz</CTAButton>
        )}
      </div>
    </header>
  );
}
