"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSessionId } from "@/lib/session";
import { PixelEvent, track } from "@/lib/analytics";
import { pricing } from "@content/pricing";
import { thankYou as copy } from "@content/site";

interface ConfirmInfo {
  paid: boolean;
  amount: number | null;
  currency: string | null;
  code: string | null;
  shareUrl: string | null;
  referredVisitors: number;
}

export default function ThankYou() {
  const searchParams = useSearchParams();
  const [info, setInfo] = useState<ConfirmInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const purchaseFired = useRef(false);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const sid = searchParams.get("sid") || getSessionId();
    const qs = new URLSearchParams();
    if (sessionId) qs.set("session_id", sessionId);
    if (sid) qs.set("sid", sid);

    fetch(`/api/confirm?${qs.toString()}`)
      .then((r) => r.json())
      .then((data: ConfirmInfo & { ok: boolean }) => {
        setInfo(data);
        if (data.paid && !purchaseFired.current) {
          purchaseFired.current = true;
          track(PixelEvent.Purchase, {
            value: (data.amount ?? pricing.founding.amount) / 100,
            currency: data.currency ?? pricing.currency,
            content_name: pricing.product.name,
          });
        }
      })
      .catch(() => setInfo(null))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const paid = info?.paid ?? false;

  return (
    <main id="main" className="relative">
      <div className="wash-blush pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-narrow py-12 sm:py-16">
        {/* Confirmation */}
        <div className="text-center animate-fade-up">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-sage-400 to-sage-600 text-white shadow-soft">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold sm:text-4xl text-balance">
            {paid ? copy.confirmedTitle : copy.pendingTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-soft text-pretty">
            {paid ? copy.confirmedSub : copy.pendingSub}
          </p>
        </div>

        {/* Launch expectations */}
        <div className="card mt-10 p-7">
          <h2 className="font-serif text-xl text-ink">{copy.launch.title}</h2>
          <ol className="mt-4 space-y-4">
            {copy.launch.items.map((item, i) => (
              <li key={item} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage-100 text-sm font-semibold text-sage-600">
                  {i + 1}
                </span>
                <span className="text-ink-soft">{item}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Referral loop */}
        <ReferralCard info={info} loading={loading} />

        <div className="mt-10 text-center">
          <Link href="/" className="btn-ghost">
            {copy.homeCta} →
          </Link>
        </div>
      </div>
    </main>
  );
}

function ReferralCard({ info, loading }: { info: ConfirmInfo | null; loading: boolean }) {
  const [copied, setCopied] = useState<string | null>(null);
  const shareUrl = info?.shareUrl ?? "";
  const r = copy.referral;
  const fullText = `${r.shareText} ${shareUrl}`.trim();

  function flash(label: string) {
    setCopied(label);
    window.setTimeout(() => setCopied(null), 2000);
  }

  async function copyToClipboard(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      flash(label);
    } catch {
      flash(label);
    }
  }

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: r.shareTitle, text: r.shareText, url: shareUrl });
        return;
      } catch {
        /* user cancelled */
      }
    }
    void copyToClipboard(shareUrl, r.copiedLabel);
  }

  const waHref = `https://wa.me/?text=${encodeURIComponent(fullText)}`;

  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-sage-200 bg-white p-7 shadow-soft">
      <h2 className="font-serif text-xl text-ink">{r.title}</h2>
      <p className="mt-1 text-ink-soft text-pretty">{r.sub}</p>

      {/* Link + copy */}
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <input
          readOnly
          value={loading ? "Generating your link…" : shareUrl}
          aria-label="Your referral link"
          className="w-full flex-1 rounded-xl border-2 border-ink/10 bg-cream-50 px-4 py-3 text-sm text-ink-soft outline-none"
          onFocus={(e) => e.currentTarget.select()}
        />
        <button
          type="button"
          disabled={loading || !shareUrl}
          onClick={() => copyToClipboard(shareUrl, r.copiedLabel)}
          className="btn-primary shrink-0 px-6 py-3 text-sm"
        >
          {copied === r.copiedLabel ? r.copiedLabel : r.copyLabel}
        </button>
      </div>

      {/* Share targets */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button type="button" onClick={nativeShare} disabled={!shareUrl} className="btn-secondary justify-center px-3 py-2.5 text-sm">
          Share
        </button>
        <a
          href={shareUrl ? waHref : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!shareUrl}
          className={`btn-secondary justify-center px-3 py-2.5 text-sm ${!shareUrl ? "pointer-events-none opacity-60" : ""}`}
        >
          WhatsApp
        </a>
        <button type="button" onClick={() => copyToClipboard(fullText, r.captionCopied)} disabled={!shareUrl} className="btn-secondary justify-center px-3 py-2.5 text-sm">
          Instagram
        </button>
        <button type="button" onClick={() => copyToClipboard(fullText, r.captionCopied)} disabled={!shareUrl} className="btn-secondary justify-center px-3 py-2.5 text-sm">
          TikTok
        </button>
      </div>

      {copied === r.captionCopied && (
        <p className="mt-3 text-sm text-sage-600" role="status">
          {r.captionCopied}
        </p>
      )}

      {info && info.referredVisitors > 0 && (
        <p className="mt-4 text-sm text-ink-soft">
          <span className="font-semibold text-sage-600">{info.referredVisitors}</span>{" "}
          {r.referredCountLabel}
        </p>
      )}
    </div>
  );
}
