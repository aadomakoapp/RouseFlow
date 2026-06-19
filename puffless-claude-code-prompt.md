# Build: Puffless — pre-launch web funnel (full product)

## Role & objective
You are building a production-ready, conversion-optimized **pre-launch marketing funnel** for a consumer mobile app called **Puffless**. The goal of this website is to validate demand and acquire users from **paid Meta ads + creator content**: capture emails, convert quiz-takers into **paying Founding Members** (pre-sale), and give me the analytics to measure CAC and funnel drop-off. Treat conversion rate, load speed, and mobile experience as the top priorities.

## The product (for all copy)
Puffless is a **3–7 minute guided morning ritual** for women who wake up puffy and want to look refreshed fast. Each session combines **face massage / gua sha, breathwork, gentle bouncing, and neck & shoulder release** — a full mini morning reset, not just face exercises. The daily loop in the app: open → rate "how puffy do you feel today?" (1–5) + select causes (poor sleep, salt, alcohol, stress, travel, period, allergies) → get a recommended short routine → optional progress + streaks.

**Positioning:** a beauty & wellness *ritual*, NOT a medical or clinical lymphatic-drainage treatment. Never make medical claims. Lead with the de-puff hook; the full-body reset is the surprise upgrade. Target user: women (25–55) who wake up puffy from poor sleep, salt, alcohol, travel, stress, hormones, and who already follow de-puff / gua sha content.

**Headline direction:** "Wake up puffy? A 5-minute morning reset for your face and body."

## Tech stack
Your choice — pick a modern, robust, well-supported stack optimized for fast load, easy deployment, and maintainability. It must be **fully functional out of the box**: real email capture, real payment checkout, and a real data store. Use environment variables for all secrets/keys, with a committed `.env.example` documenting every variable. Include a clear `README.md` covering setup, required keys, how to run locally, and how to deploy. Pick a deployment target that's free/cheap and trivial to ship to, and document it.

## Architecture — build ALL of the following

### 1. Marketing homepage
A long-form scrolling page that exists mainly to funnel visitors into the quiz. Every CTA leads into the quiz. Sections in this order:
1. **Sticky header** — logo, minimal nav, contrasting "Get founding offer" button.
2. **Hero** — headline + one-line subhead + single primary CTA "Take the 60-second quiz" + a soft visual (use an elegant SVG/gradient or labeled image placeholder).
3. **Trust strip** — three credibility badges (e.g. "Built around a 5-minute daily ritual," "Loved by early testers," "As seen on TikTok"). Use honest placeholders, clearly marked, that I can swap.
4. **"All your morning reset rituals in one app"** — feature bullets + product mockup placeholder.
5. **Three benefit cards** — De-puff your face / Wake up your body / Calm start to the day — each with a CTA into the quiz.
6. **How it works** — Check in → Get your reset → Look refreshed in 5 minutes.
7. **Brand/mission block** — short emotional statement about the morning ritual.
8. **Social proof** — testimonial cards + before/after image placeholders (clearly labeled as placeholders).
9. **FAQ** — include "Is this medical lymphatic drainage?" → No, a wellness ritual; "Will results last?" → It's a daily refresh ritual; "Do I need a gua sha?" → No, hands-only mode included; "When does it launch?".
10. **Footer** — legal links, socials, app-store "coming soon" badges, and the disclaimer: *"Puffless is a wellness and beauty ritual, not a medical device or treatment. Not intended to diagnose, treat, or cure any condition."*

### 2. Quiz onboarding funnel (the conversion engine)
A multi-step quiz modeled on the Luvly / Noom-style paywall funnel. This is the most important part — make it feel fast, personal, and rewarding.

Requirements:
- Persistent **progress bar**; **one question per screen**; large tappable single/multi-select cards; smooth transitions; a back button; answers stored and submitted with the lead.
- **Q1 (low-friction hook):** "How puffy do you usually wake up?" — a 1–5 scale of tappable cards. (No commitment asked yet.)
- Then ~12–16 steps total, including:
  - Main goal (de-puff face / sharper jawline / calmer mornings / more energy)
  - Puffiness triggers (multi-select: poor sleep, salt, alcohol, stress, travel, period, allergies, not sure)
  - Age range
  - Morning time available (under 3 min / 5 min / 10 min)
  - Current habits (do you use gua sha? face yoga? nothing yet?)
  - Sleep quality, water intake, stress level
- **2–3 interstitial trust/education screens** interspersed (e.g. "Facial puffiness peaks in the first hour after waking — that's why a morning ritual works.") to build belief and momentum.
- **"Building your personalized reset plan…"** animated loading screen with a checklist ticking off items — to manufacture perceived value.
- **Email capture screen** ("Where should we send your plan?") — gated near the end, after sunk-cost investment. Real capture into the data store.
- **Results + paywall screen:** "Your morning reset plan is ready," a simple projected-feeling visual based on their answers, and the **Founding Member offer** — ~$24 lifetime founding price vs $39.99 normal annual — with a countdown timer and a real **Stripe checkout** (Stripe Payment Link or Checkout Session). On success, route to the thank-you/referral page.

### 3. Thank-you / referral page
Post-signup/purchase page confirming their founding spot, setting launch expectations, and including a **refer-a-friend share loop** (unique shareable link or simple referral code, with prefilled share text for Instagram/TikTok/WhatsApp) to lower CAC. Track referrals in the data store.

### 4. Legal pages
Privacy Policy and Terms of Use pages (placeholder-but-structured content appropriate for an EU/US beauty-wellness app collecting email + payment), plus a cookie/consent notice. These are required for Meta ad approval and App Store readiness.

### 5. Analytics dashboard (private)
A simple password-protected admin view showing: total signups, paying founding members, conversion rate, **funnel drop-off by quiz step**, traffic broken down by **UTM source/medium/campaign**, and a table of recent signups with their quiz answers and referral source. Make drop-off visualization clear so I can see exactly where people quit.

## Cross-cutting requirements
- **Mobile-first.** The majority of traffic is mobile from Meta ads — design for the phone first, then scale up.
- **Aesthetic: soft & calm beauty.** Blush / sage / cream palette, an elegant serif for headlines + a clean sans for body, rounded corners, generous whitespace, gentle micro-animations, spa-like and feminine but premium. Prefer CSS gradients and SVG over heavy images for speed.
- **Tracking & attribution:** Integrate **Meta Pixel** (env var for ID) firing standard events: `PageView`, `ViewContent`, a custom `StartQuiz`, `CompleteQuiz`, `Lead` (on email submit), `InitiateCheckout` (Stripe click), `Purchase` (on success). Also support a Google Analytics / GA4 ID via env var. **Capture all `utm_*` parameters** on landing, persist them through the funnel, and store them with the lead and the Meta events.
- **Performance & SEO:** fast LCP, lazy-loaded images, semantic HTML, accessible (WCAG AA: contrast, focus states, alt text, keyboard nav), Open Graph + Twitter meta tags with image placeholders, favicon, sitemap, robots.txt (noindex the quiz/admin).
- **Build it so copy and offers are easy to edit** — keep all marketing copy, quiz questions/answers, pricing, and trust badges in clearly organized content/config files, not buried in markup, so I can iterate on ad angles quickly.
- **Code quality:** clean, commented, organized, version-control-ready (`.gitignore`, no secrets committed). Include the `README.md` and `.env.example`.

## Deliverables
A complete, runnable codebase implementing everything above, a `README.md` with setup/deploy instructions and the full list of keys I need to provide (Stripe, Meta Pixel, GA4, email/data store, admin password), and the site deployable in well under an hour once I add my keys. After building, give me a short checklist of exactly what I need to fill in to go live.
