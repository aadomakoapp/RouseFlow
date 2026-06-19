import Link from "next/link";
import { brand } from "@content/site";

/** Rouse app-icon mark + wordmark. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name} home`}
      className={`group inline-flex items-center gap-2 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/rouse-app-icon.svg"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        className="h-9 w-9 rounded-[10px] shadow-sm"
      />
      <span className="font-serif text-xl font-semibold tracking-tight text-ink">
        {brand.name}
      </span>
    </Link>
  );
}
