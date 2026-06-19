import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return (
    <main id="main" className="min-h-[100dvh] bg-cream-50">
      <AdminDashboard />
    </main>
  );
}
