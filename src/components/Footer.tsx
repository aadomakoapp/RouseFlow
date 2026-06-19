import Link from "next/link";
import Logo from "./Logo";
import { footer } from "@content/site";

/** Footer — legal links, socials, "coming soon" store badges, disclaimer. */
export default function Footer() {
  return (
    <footer className="border-t border-ink/[0.08] bg-cream-100">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-ink-soft">{footer.blurb}</p>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-faint">
                {footer.appStores.note}
              </p>
              <div className="mt-2 flex gap-2">
                {footer.appStores.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-white px-3 py-2 text-xs font-medium text-ink-soft"
                  >
                    <span className="h-2 w-2 rounded-full bg-sage-400" aria-hidden="true" />
                    {badge}
                    <span className="text-ink-faint">· soon</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-ink">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-ink/[0.08] pt-6">
          <p className="rounded-xl bg-white/60 px-4 py-3 text-xs leading-relaxed text-ink-faint">
            {footer.disclaimer}
          </p>
          <p className="mt-4 text-xs text-ink-faint">
            {footer.copyright}
            {" · "}
            <span>
              Illustrations by{" "}
              <a
                href="https://popsy.co"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-ink-soft"
              >
                Popsy
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
