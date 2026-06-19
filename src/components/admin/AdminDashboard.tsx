"use client";

import { useCallback, useEffect, useState } from "react";
import type { DashboardStats } from "@/lib/types";

type View = "loading" | "login" | "dashboard";

export default function AdminDashboard() {
  const [view, setView] = useState<View>("loading");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadStats = useCallback(async () => {
    const res = await fetch("/api/admin/stats", { cache: "no-store" });
    if (res.status === 401) {
      setView("login");
      return;
    }
    const data = await res.json();
    if (data.ok) {
      setStats(data.stats);
      setView("dashboard");
    } else {
      setView("login");
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    setBusy(false);
    if (data.ok) {
      setPassword("");
      setView("loading");
      await loadStats();
    } else {
      setError(data.error || "Login failed");
    }
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setStats(null);
    setView("login");
  }

  if (view === "loading") {
    return <div className="grid min-h-[60vh] place-items-center text-ink-faint">Loading…</div>;
  }

  if (view === "login") {
    return (
      <div className="grid min-h-[80vh] place-items-center px-5">
        <form onSubmit={login} className="card w-full max-w-sm p-8">
          <h1 className="font-serif text-2xl text-ink">Rouse Admin</h1>
          <p className="mt-1 text-sm text-ink-soft">Enter the dashboard password.</p>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            aria-label="Admin password"
            className="mt-5 w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 outline-none focus:border-sage-500"
          />
          {error && <p className="mt-2 text-sm text-blush-700">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary mt-4 w-full">
            {busy ? "Checking…" : "Log in"}
          </button>
        </form>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="container-page py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl text-ink">Analytics</h1>
          <p className="text-sm text-ink-faint">
            Updated {new Date(stats.generatedAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => loadStats()} className="btn-secondary px-4 py-2 text-sm">
            Refresh
          </button>
          <button onClick={logout} className="btn-ghost text-sm">
            Log out
          </button>
        </div>
      </div>

      {stats.usingFileStore && (
        <p className="mt-4 rounded-xl bg-gold-300/30 px-4 py-2.5 text-sm text-ink">
          ⚠️ Using the local file data store. Set <code>DATABASE_URL</code> for persistent
          production data.
        </p>
      )}

      {/* KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Kpi label="Quiz starts" value={stats.totals.started} />
        <Kpi label="Leads (email)" value={stats.totals.leads} />
        <Kpi label="Checkouts" value={stats.totals.checkouts} />
        <Kpi label="Founding members" value={stats.totals.purchases} accent />
        <Kpi
          label="Revenue"
          value={`${stats.totals.currency} ${stats.totals.revenue.toLocaleString()}`}
        />
        <Kpi label="Quiz→Purchase" value={`${stats.rates.overall}%`} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Kpi label="Quiz → Lead" value={`${stats.rates.quizToLead}%`} small />
        <Kpi label="Lead → Purchase" value={`${stats.rates.leadToPurchase}%`} small />
        <Kpi label="Overall conversion" value={`${stats.rates.overall}%`} small />
      </div>

      {/* Funnel */}
      <Section title="Funnel drop-off by quiz step">
        <div className="space-y-2">
          {stats.funnel.map((step) => (
            <div key={step.id} className="flex items-center gap-3">
              <div className="w-40 shrink-0 truncate text-xs text-ink-soft sm:w-52" title={step.label}>
                {step.label}
              </div>
              <div className="relative h-7 flex-1 overflow-hidden rounded-lg bg-cream-100">
                <div
                  className="flex h-full items-center justify-end rounded-lg bg-gradient-to-r from-sage-400 to-sage-600 pr-2 text-[11px] font-medium text-white transition-all"
                  style={{ width: `${Math.max(3, step.pctOfStart)}%` }}
                >
                  {step.reached}
                </div>
              </div>
              <div className="w-24 shrink-0 text-right text-xs">
                <span className="text-ink-soft">{step.pctOfStart}%</span>
                {step.dropFromPrev > 0 && (
                  <span className="ml-1 text-blush-700">−{step.dropFromPrev}%</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          Bar = how many reached the step (and % of all quiz starts). Red = drop from the
          previous step — your biggest leak is the largest red number.
        </p>
      </Section>

      {/* UTM */}
      <Section title="Traffic by UTM source / medium / campaign">
        <Table
          head={["Source", "Medium", "Campaign", "Visitors", "Leads", "Purchases", "Revenue"]}
          rows={stats.utm.map((u) => [
            u.source,
            u.medium,
            u.campaign,
            String(u.visitors),
            String(u.leads),
            String(u.purchases),
            u.revenue ? `${stats.totals.currency} ${u.revenue.toLocaleString()}` : "—",
          ])}
          empty="No traffic captured yet."
        />
      </Section>

      {/* Referrals */}
      <Section title="Referrals">
        <Table
          head={["Referral code", "Referred visitors", "Referred purchases"]}
          rows={stats.referrals.map((r) => [
            r.code,
            String(r.referredVisitors),
            String(r.referredPurchases),
          ])}
          empty="No referrals yet."
        />
      </Section>

      {/* Recent signups */}
      <Section title="Recent signups">
        <Table
          head={["When", "Email", "Status", "Goal", "Source", "Campaign", "Ref by", "Paid"]}
          rows={stats.recent.map((l) => [
            new Date(l.created_at).toLocaleString(),
            l.email || "—",
            l.status,
            l.goal || "—",
            l.source || "(direct)",
            l.campaign || "—",
            l.referred_by || "—",
            l.amount ? `${stats.totals.currency} ${(l.amount / 100).toFixed(2)}` : "—",
          ])}
          empty="No signups yet."
        />
      </Section>
    </div>
  );
}

function Kpi({
  label,
  value,
  accent,
  small,
}: {
  label: string;
  value: string | number;
  accent?: boolean;
  small?: boolean;
}) {
  return (
    <div className={`card p-4 ${accent ? "ring-2 ring-sage-200" : ""}`}>
      <p className="text-xs text-ink-faint">{label}</p>
      <p className={`mt-1 font-serif font-semibold text-ink ${small ? "text-xl" : "text-2xl"}`}>
        {value}
      </p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card mt-6 p-5">
      <h2 className="font-serif text-lg text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Table({
  head,
  rows,
  empty,
}: {
  head: string[];
  rows: string[][];
  empty: string;
}) {
  if (rows.length === 0) {
    return <p className="text-sm text-ink-faint">{empty}</p>;
  }
  return (
    <div className="-mx-2 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-left text-xs uppercase tracking-wide text-ink-faint">
            {head.map((h) => (
              <th key={h} className="px-2 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-ink/[0.06]">
              {row.map((cell, j) => (
                <td key={j} className="px-2 py-2 text-ink-soft">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
