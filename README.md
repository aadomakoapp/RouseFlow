# RouseFlow

The Rouse marketing site + quiz funnel. Live at **https://rouseflow.com**.

- **Hosting:** Cloudflare Workers (via OpenNext)
- **Database:** Supabase Postgres (the `leads` table), reached through Cloudflare Hyperdrive
- **Framework:** Next.js

---

## 1. Test changes locally (before going live)

From this folder, run:

```bash
./dev.sh
```

Then open **http://localhost:3000** in your browser. The page reloads automatically as you edit files. Press **Ctrl+C** to stop.

> First run installs dependencies and takes a minute. After that it's fast.
> This is local only — nothing is published until you deploy (step 3).

---

## 2. Make changes

Most of what you'll want to edit is **text/content**, which lives in the `content/` folder — no coding needed, just change the words in quotes:

| To change…                                   | Edit this file            |
| -------------------------------------------- | ------------------------- |
| Headlines, testimonials, FAQ, section copy   | `content/site.ts`         |
| Pricing / the founding offer                 | `content/pricing.ts`      |
| Quiz questions & answers                     | `content/quiz.ts`         |
| Privacy / Terms legal text                   | `content/legal.ts`        |

The **look** of each section lives in `src/components/` (e.g. `Hero.tsx`, `SocialProof.tsx`, `FAQ.tsx`). The homepage decides the order of sections in `src/app/page.tsx`.

Images go in the `public/` folder (e.g. `public/testimonials/`).

After saving, check it on the local server (step 1). When it looks right, deploy (step 3).

---

## 3. Deploy (publish your changes to rouseflow.com)

```bash
npm run deploy
```

This builds the site and pushes it live to **https://rouseflow.com**. It takes a couple of minutes. When it finishes you'll see `Deployed rouse triggers` and the custom domains.

---

## Where the data goes

- Quiz leads and emails are saved to the **Supabase** `leads` table.
- View signups/stats at **https://rouseflow.com/admin** (set `ADMIN_PASSWORD` to enable it — see below).

---

## Secrets & settings (env files)

Secrets are kept in **gitignored** files (never committed):

- `.env.local` — used when testing locally (`./dev.sh`).
- `.env.production.local` — used when building for production (sets the live URL).
- `.dev.vars` — used by the Cloudflare local preview.

Production secrets live in Cloudflare. To add/update one:

```bash
npx wrangler secret put NAME_OF_SECRET   # e.g. ADMIN_PASSWORD
```

Common keys you can set to unlock features (all optional; the site runs without them):

| Key                                   | Unlocks                                  |
| ------------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_REVENUECAT_WEB_API_KEY`  | The paywall / payments (RevenueCat)      |
| `RESEND_API_KEY` + `EMAIL_FROM`       | Sending the "plan ready" email           |
| `NEXT_PUBLIC_META_PIXEL_ID`           | Meta (Facebook/Instagram) ad tracking    |
| `NEXT_PUBLIC_GA4_ID`                  | Google Analytics                         |
| `ADMIN_PASSWORD`                      | The `/admin` dashboard login             |

See `.env.example` for the full list with explanations.

---

## Cheat sheet

| I want to…                  | Command                                   |
| --------------------------- | ----------------------------------------- |
| Test locally                | `./dev.sh`  → http://localhost:3000       |
| Publish changes live        | `npm run deploy`                          |
| Add/change a secret         | `npx wrangler secret put NAME`            |
| Preview the real Worker     | `npm run preview`                         |
