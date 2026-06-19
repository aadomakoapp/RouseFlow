import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyToken } from "@/lib/auth";
import { getStore } from "@/lib/db";
import { computeStats } from "@/lib/stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/stats -> aggregated dashboard data (requires admin cookie). */
export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!verifyToken(token)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const store = getStore();
  const leads = await store.allLeads();
  const stats = computeStats(leads, store.usingFileStore);
  return NextResponse.json({ ok: true, stats });
}
