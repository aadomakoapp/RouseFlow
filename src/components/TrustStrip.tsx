import { trustStrip } from "@content/site";

/** Three credibility badges. Honest placeholders, clearly swappable. */
export default function TrustStrip() {
  return (
    <section aria-label="Credibility" className="border-y border-ink/[0.06] bg-white/50">
      <div className="container-page grid grid-cols-1 gap-4 py-6 sm:grid-cols-3 sm:gap-6">
        {trustStrip.badges.map((badge) => (
          <div key={badge.label} className="flex items-center justify-center gap-2.5 text-center">
            <CheckMark />
            <div className="text-sm font-medium text-ink">
              {badge.label}
              {badge.note && (
                <span className="ml-1 block text-xs font-normal text-ink-faint">
                  ({badge.note})
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-600">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
