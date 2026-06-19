import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import type { Attribution } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/waitlist
 * Low-friction interest capture. Inserts the email + UTM attribution into the
 * dedicated Supabase `waitlist` table. Duplicate emails are ignored.
 */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const a = (
    body.attribution && typeof body.attribution === "object" ? body.attribution : {}
  ) as Attribution;
  const userAgent = req.headers.get("user-agent") ?? null;

  try {
    const sql = await getSql();
    await sql/* sql */ `
      insert into waitlist (
        email, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
        referrer, landing_path, referred_by, user_agent
      ) values (
        ${email}, ${a.utm_source ?? null}, ${a.utm_medium ?? null},
        ${a.utm_campaign ?? null}, ${a.utm_term ?? null}, ${a.utm_content ?? null},
        ${a.referrer ?? null}, ${a.landing_path ?? null}, ${a.referred_by ?? null},
        ${userAgent}
      )
      on conflict (email) do nothing;
    `;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
