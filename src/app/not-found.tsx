import Link from "next/link";
import SlimHeader from "@/components/SlimHeader";

export default function NotFound() {
  return (
    <>
      <SlimHeader />
      <main id="main" className="grid min-h-[70vh] place-items-center px-5 text-center">
        <div>
          <p className="eyebrow">404</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">This page drifted off</h1>
          <p className="mx-auto mt-3 max-w-sm text-ink-soft">
            Let&apos;s get you back to your reset.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link href="/" className="btn-secondary">
              Home
            </Link>
            <Link href="/quiz" className="btn-primary">
              Take the quiz
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
