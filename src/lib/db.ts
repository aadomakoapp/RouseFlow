/**
 * Data store adapter.
 *
 * Two interchangeable backends behind one interface:
 *   1. Postgres  — used when DATABASE_URL is set (Neon / Supabase / Vercel PG / etc).
 *   2. Local file — JSON at ./.data/store.json, used when DATABASE_URL is unset.
 *      This makes the app run with ZERO setup for local dev. Note: serverless
 *      filesystems are ephemeral, so always set DATABASE_URL in production.
 *
 * Server-only module — never import from a "use client" component.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { isPostgresEnabled, serverEnv } from "./env";
import type { Lead, LeadStatus, LeadUpsert } from "./types";

// ---------------------------------------------------------------------------
// Common helpers
// ---------------------------------------------------------------------------

const STATUS_RANK: Record<LeadStatus, number> = {
  started: 1,
  lead: 2,
  checkout: 3,
  purchased: 4,
};

function maxStatus(a: LeadStatus, b: LeadStatus): LeadStatus {
  return STATUS_RANK[a] >= STATUS_RANK[b] ? a : b;
}

export interface SetPurchasedInput {
  id: string;
  stripe_session_id: string;
  amount: number;
  currency: string;
}

export interface Store {
  upsertLead(input: LeadUpsert): Promise<Lead>;
  getLead(id: string): Promise<Lead | null>;
  getLeadByReferralCode(code: string): Promise<Lead | null>;
  setPurchased(input: SetPurchasedInput): Promise<Lead | null>;
  allLeads(): Promise<Lead[]>;
  usingFileStore: boolean;
}

function nowIso(): string {
  return new Date().toISOString();
}

// ---------------------------------------------------------------------------
// File-backed store (local dev fallback)
// ---------------------------------------------------------------------------

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

class FileStore implements Store {
  usingFileStore = true;
  /** Serialize writes to avoid clobbering the JSON file under concurrency. */
  private chain: Promise<unknown> = Promise.resolve();

  private async readAll(): Promise<Record<string, Lead>> {
    try {
      const raw = await fs.readFile(DATA_FILE, "utf8");
      return JSON.parse(raw) as Record<string, Lead>;
    } catch {
      return {};
    }
  }

  private async writeAll(data: Record<string, Lead>): Promise<void> {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
  }

  /** Run a read-modify-write transaction serially. */
  private transact<T>(fn: (data: Record<string, Lead>) => T): Promise<T> {
    const run = async (): Promise<T> => {
      const data = await this.readAll();
      const result = fn(data);
      await this.writeAll(data);
      return result;
    };
    const next = this.chain.then(run, run);
    this.chain = next.catch(() => undefined);
    return next;
  }

  async upsertLead(input: LeadUpsert): Promise<Lead> {
    return this.transact((data) => {
      const existing = data[input.id];
      const merged = mergeLead(existing, input);
      data[input.id] = merged;
      return merged;
    });
  }

  async getLead(id: string): Promise<Lead | null> {
    const data = await this.readAll();
    return data[id] ?? null;
  }

  async getLeadByReferralCode(code: string): Promise<Lead | null> {
    const data = await this.readAll();
    return (
      Object.values(data).find((l) => l.referral_code === code) ?? null
    );
  }

  async setPurchased(input: SetPurchasedInput): Promise<Lead | null> {
    return this.transact((data) => {
      const lead = data[input.id];
      if (!lead) return null;
      if (lead.status !== "purchased") {
        lead.status = "purchased";
        lead.purchased_at = nowIso();
      }
      lead.amount = input.amount;
      lead.currency = input.currency;
      lead.stripe_session_id = input.stripe_session_id;
      lead.updated_at = nowIso();
      data[input.id] = lead;
      return lead;
    });
  }

  async allLeads(): Promise<Lead[]> {
    const data = await this.readAll();
    return Object.values(data).sort((a, b) =>
      a.created_at < b.created_at ? 1 : -1,
    );
  }
}

/** Merge an incoming upsert onto an existing lead (first-touch attribution). */
function mergeLead(existing: Lead | undefined, input: LeadUpsert): Lead {
  const ts = nowIso();
  const attr = input.attribution ?? {};
  if (!existing) {
    return {
      id: input.id,
      email: input.email ?? null,
      status: input.status ?? "started",
      answers: input.answers ?? {},
      max_step: input.max_step ?? 0,
      total_steps: input.total_steps ?? 0,
      goal: input.goal ?? null,
      utm_source: attr.utm_source ?? null,
      utm_medium: attr.utm_medium ?? null,
      utm_campaign: attr.utm_campaign ?? null,
      utm_term: attr.utm_term ?? null,
      utm_content: attr.utm_content ?? null,
      referrer: attr.referrer ?? null,
      landing_path: attr.landing_path ?? null,
      referral_code: input.referral_code ?? null,
      referred_by: attr.referred_by ?? null,
      user_agent: input.user_agent ?? null,
      amount: null,
      currency: null,
      stripe_session_id: null,
      created_at: ts,
      updated_at: ts,
      purchased_at: null,
    };
  }
  return {
    ...existing,
    email: input.email ?? existing.email,
    status: input.status
      ? maxStatus(existing.status, input.status)
      : existing.status,
    answers: { ...existing.answers, ...(input.answers ?? {}) },
    max_step: Math.max(existing.max_step, input.max_step ?? 0),
    total_steps: Math.max(existing.total_steps, input.total_steps ?? 0),
    goal: input.goal ?? existing.goal,
    // First-touch attribution: keep the earliest non-null values.
    utm_source: existing.utm_source ?? attr.utm_source ?? null,
    utm_medium: existing.utm_medium ?? attr.utm_medium ?? null,
    utm_campaign: existing.utm_campaign ?? attr.utm_campaign ?? null,
    utm_term: existing.utm_term ?? attr.utm_term ?? null,
    utm_content: existing.utm_content ?? attr.utm_content ?? null,
    referrer: existing.referrer ?? attr.referrer ?? null,
    landing_path: existing.landing_path ?? attr.landing_path ?? null,
    referral_code: existing.referral_code ?? input.referral_code ?? null,
    referred_by: existing.referred_by ?? attr.referred_by ?? null,
    user_agent: existing.user_agent ?? input.user_agent ?? null,
    updated_at: ts,
  };
}

// ---------------------------------------------------------------------------
// Postgres store
// ---------------------------------------------------------------------------

// Lazy import so the `postgres` driver is never pulled into a build that
// doesn't use it, and so schema init runs exactly once per process.
type Sql = import("postgres").Sql;

const g = globalThis as unknown as {
  __pf_sql?: Sql;
  __pf_schema?: Promise<void>;
};

/**
 * Resolve the Postgres connection string. On Cloudflare Workers we prefer the
 * Hyperdrive binding (which pools + accelerates the upstream DB connection so a
 * fresh client per request is cheap); everywhere else (local dev, Vercel, etc.)
 * we fall back to DATABASE_URL.
 */
async function resolveDb(): Promise<{ connectionString: string; viaHyperdrive: boolean }> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const env = getCloudflareContext().env as unknown as {
      HYPERDRIVE?: { connectionString?: string };
    };
    const cs = env?.HYPERDRIVE?.connectionString;
    if (cs) return { connectionString: cs, viaHyperdrive: true };
  } catch {
    /* not running under the Cloudflare adapter — use DATABASE_URL */
  }
  return { connectionString: serverEnv.databaseUrl(), viaHyperdrive: false };
}

export async function getSql(): Promise<Sql> {
  if (!g.__pf_sql) {
    const { default: postgres } = await import("postgres");
    const { connectionString, viaHyperdrive } = await resolveDb();
    g.__pf_sql = postgres(connectionString, {
      max: 5,
      idle_timeout: 20,
      connect_timeout: 15,
      // Hyperdrive terminates TLS to the origin DB and recommends fetch_types:false.
      // Direct connections require SSL; prepare:false keeps us compatible with
      // serverless poolers (e.g. Supabase's transaction-mode pooler).
      ...(viaHyperdrive
        ? { fetch_types: false }
        : { ssl: "require" as const, prepare: false }),
    });
  }
  if (!g.__pf_schema) {
    g.__pf_schema = ensureSchema(g.__pf_sql);
  }
  await g.__pf_schema;
  return g.__pf_sql;
}

async function ensureSchema(sql: Sql): Promise<void> {
  await sql/* sql */ `
    create table if not exists leads (
      id text primary key,
      email text,
      status text not null default 'started',
      answers jsonb not null default '{}'::jsonb,
      max_step int not null default 0,
      total_steps int not null default 0,
      goal text,
      utm_source text,
      utm_medium text,
      utm_campaign text,
      utm_term text,
      utm_content text,
      referrer text,
      landing_path text,
      referral_code text,
      referred_by text,
      user_agent text,
      amount int,
      currency text,
      stripe_session_id text,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now(),
      purchased_at timestamptz
    );
  `;
  await sql`create index if not exists idx_leads_referral_code on leads(referral_code);`;
  await sql`create index if not exists idx_leads_referred_by on leads(referred_by);`;
  await sql`create index if not exists idx_leads_status on leads(status);`;
  await sql`create index if not exists idx_leads_created on leads(created_at);`;
}

function rowToLead(row: Record<string, unknown>): Lead {
  const iso = (v: unknown): string | null => {
    if (!v) return null;
    return v instanceof Date ? v.toISOString() : String(v);
  };
  return {
    id: String(row.id),
    email: (row.email as string) ?? null,
    status: row.status as LeadStatus,
    answers: (row.answers as Record<string, unknown>) ?? {},
    max_step: Number(row.max_step ?? 0),
    total_steps: Number(row.total_steps ?? 0),
    goal: (row.goal as string) ?? null,
    utm_source: (row.utm_source as string) ?? null,
    utm_medium: (row.utm_medium as string) ?? null,
    utm_campaign: (row.utm_campaign as string) ?? null,
    utm_term: (row.utm_term as string) ?? null,
    utm_content: (row.utm_content as string) ?? null,
    referrer: (row.referrer as string) ?? null,
    landing_path: (row.landing_path as string) ?? null,
    referral_code: (row.referral_code as string) ?? null,
    referred_by: (row.referred_by as string) ?? null,
    user_agent: (row.user_agent as string) ?? null,
    amount: row.amount == null ? null : Number(row.amount),
    currency: (row.currency as string) ?? null,
    stripe_session_id: (row.stripe_session_id as string) ?? null,
    created_at: iso(row.created_at) ?? nowIso(),
    updated_at: iso(row.updated_at) ?? nowIso(),
    purchased_at: iso(row.purchased_at),
  };
}

class PostgresStore implements Store {
  usingFileStore = false;

  async upsertLead(input: LeadUpsert): Promise<Lead> {
    const sql = await getSql();
    const a = input.attribution ?? {};
    const answers = JSON.stringify(input.answers ?? {});
    const status = input.status ?? "started";
    const rows = await sql/* sql */ `
      insert into leads (
        id, email, status, answers, max_step, total_steps, goal,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content,
        referrer, landing_path, referral_code, referred_by, user_agent
      ) values (
        ${input.id}, ${input.email ?? null}, ${status}, ${answers}::jsonb,
        ${input.max_step ?? 0}, ${input.total_steps ?? 0}, ${input.goal ?? null},
        ${a.utm_source ?? null}, ${a.utm_medium ?? null}, ${a.utm_campaign ?? null},
        ${a.utm_term ?? null}, ${a.utm_content ?? null}, ${a.referrer ?? null},
        ${a.landing_path ?? null}, ${input.referral_code ?? null},
        ${a.referred_by ?? null}, ${input.user_agent ?? null}
      )
      on conflict (id) do update set
        email = coalesce(excluded.email, leads.email),
        status = case
          when (case excluded.status when 'purchased' then 4 when 'checkout' then 3 when 'lead' then 2 else 1 end)
             > (case leads.status    when 'purchased' then 4 when 'checkout' then 3 when 'lead' then 2 else 1 end)
          then excluded.status else leads.status end,
        answers = leads.answers || excluded.answers,
        max_step = greatest(leads.max_step, excluded.max_step),
        total_steps = greatest(leads.total_steps, excluded.total_steps),
        goal = coalesce(excluded.goal, leads.goal),
        utm_source = coalesce(leads.utm_source, excluded.utm_source),
        utm_medium = coalesce(leads.utm_medium, excluded.utm_medium),
        utm_campaign = coalesce(leads.utm_campaign, excluded.utm_campaign),
        utm_term = coalesce(leads.utm_term, excluded.utm_term),
        utm_content = coalesce(leads.utm_content, excluded.utm_content),
        referrer = coalesce(leads.referrer, excluded.referrer),
        landing_path = coalesce(leads.landing_path, excluded.landing_path),
        referral_code = coalesce(leads.referral_code, excluded.referral_code),
        referred_by = coalesce(leads.referred_by, excluded.referred_by),
        user_agent = coalesce(leads.user_agent, excluded.user_agent),
        updated_at = now()
      returning *;
    `;
    return rowToLead(rows[0]);
  }

  async getLead(id: string): Promise<Lead | null> {
    const sql = await getSql();
    const rows = await sql`select * from leads where id = ${id} limit 1;`;
    return rows[0] ? rowToLead(rows[0]) : null;
  }

  async getLeadByReferralCode(code: string): Promise<Lead | null> {
    const sql = await getSql();
    const rows =
      await sql`select * from leads where referral_code = ${code} limit 1;`;
    return rows[0] ? rowToLead(rows[0]) : null;
  }

  async setPurchased(input: SetPurchasedInput): Promise<Lead | null> {
    const sql = await getSql();
    const rows = await sql/* sql */ `
      update leads set
        status = 'purchased',
        amount = ${input.amount},
        currency = ${input.currency},
        stripe_session_id = ${input.stripe_session_id},
        purchased_at = coalesce(purchased_at, now()),
        updated_at = now()
      where id = ${input.id}
      returning *;
    `;
    return rows[0] ? rowToLead(rows[0]) : null;
  }

  async allLeads(): Promise<Lead[]> {
    const sql = await getSql();
    const rows = await sql`select * from leads order by created_at desc;`;
    return rows.map(rowToLead);
  }
}

// ---------------------------------------------------------------------------
// Singleton selector
// ---------------------------------------------------------------------------

let _store: Store | null = null;

export function getStore(): Store {
  if (!_store) {
    _store = isPostgresEnabled() ? new PostgresStore() : new FileStore();
  }
  return _store;
}
