import Link from "next/link";

type Variant = "primary" | "secondary";

/**
 * The funnel's single job: send people into the quiz. Every CTA on the
 * marketing site uses this and points at /quiz by default.
 */
export default function CTAButton({
  href = "/quiz",
  children,
  variant = "primary",
  large = false,
  className = "",
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  large?: boolean;
  className?: string;
}) {
  const base = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <Link href={href} className={`${base} ${large ? "btn-lg" : ""} ${className}`}>
      {children}
    </Link>
  );
}
