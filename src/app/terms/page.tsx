import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { termsOfUse } from "@content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of Rouse and the founding membership.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={termsOfUse} />;
}
