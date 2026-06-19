/**
 * All marketing copy for the Rouse homepage, header, footer, and SEO.
 * Edit freely to iterate on ad angles — nothing here is buried in markup.
 *
 * Positioning guardrails (keep these true in any copy you write):
 *  - A beauty & wellness *ritual*, never a medical / clinical treatment.
 *  - Lead with the de-puff hook; the full-body reset is the surprise upgrade.
 *  - No medical claims. No "lymphatic drainage treatment" language.
 */

export const brand = {
  name: "Rouse",
  tagline: "A reset for whenever you feel off",
  /** Used in <title>, OG tags, etc. */
  seoTitle: "Rouse: a reset for whenever you feel off",
  seoDescription:
    "Puffy, groggy, lethargic or tense? Tell Rouse how you're feeling and it picks the right reset (face massage, gua sha, breathwork and gentle movement) in as much or as little time as you have.",
  email: "hello@rouse.app",
};

export const nav = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "What's inside", href: "#whats-inside" },
    { label: "FAQ", href: "#faq" },
  ],
  // Every CTA leads into the quiz / reset flow.
  ctaLabel: "Start free",
  ctaHref: "/quiz",
};

export const hero = {
  // Coral ✨ accent line — reinforces the core positioning.
  eyebrow: "A coach, not a content pile",
  headline: "Puffy, groggy, lethargic, tense? Reset in the time you've got.",
  subhead:
    "Tell Rouse how you're feeling and it gives you the right reset to de-puff your face, lift your energy, and release tension, whenever you need it.",
  // Standalone CTA (the interactive check-in card carries the main action).
  ctaPrimary: { label: "Start my reset", href: "/quiz" },
  skipLabel: "Skip to the full quiz",
  skipHref: "/quiz",
  microcopy: "Free check-in · Personalized reset · No app download needed yet",
};

/**
 * Interactive hero check-in — proves "it picks for you" before the visitor
 * commits. Tapping a cause swaps the recommended routine name (real, rule-based
 * personalization, no fake AI), then routes into the full quiz.
 */
export const checkIn = {
  prompt1: "How are you feeling right now?",
  moods: [
    { id: "puffy", emoji: "😮‍💨", label: "Puffy" },
    { id: "groggy", emoji: "😴", label: "Groggy" },
    { id: "lethargic", emoji: "🪫", label: "Lethargic" },
    { id: "tense", emoji: "😣", label: "Tense" },
    { id: "wrecked", emoji: "🥱", label: "Wrecked" },
  ],
  prompt2: "What's behind it?",
  causes: [
    { id: "salty", label: "Salty food" },
    { id: "sleep", label: "Poor sleep" },
    { id: "drinks", label: "A few drinks" },
    { id: "flight", label: "Long flight" },
    { id: "longday", label: "Long day" },
    { id: "unsure", label: "Not sure" },
  ],
  // Routine name changes by cause to prove personalization.
  routines: {
    salty: "Salt-Bloat De-Puff",
    sleep: "Low-Sleep Pick-Me-Up",
    drinks: "After-Drinks De-Puff",
    flight: "Post-Flight Reset",
    longday: "End-of-Day Unwind",
    unsure: "Your Anytime Reset",
  } as Record<string, string>,
  resultLead: "Here's your reset:",
  resultSteps: "Breathe → energize → drain → de-puff.",
  duration: "3–7 min · your call",
  cta: "Start free",
  restart: "Start over",
};

/** Section 3 — the story / empathy block right below the hero. */
export const story = {
  // Small framing label above the block.
  eyebrow: "Sound familiar?",
  paragraphs: [
    "We've all hit that wall. The 3pm crash. The morning after a salty dinner or one-too-many. The fog after a long flight. The day you wake up puffy and behind before it even starts.",
    "Your face and body tell on you: puffy, heavy, low.",
    "Rouse is the reset that wakes your system up from the inside: your own circulation, breath, and movement doing the work. It learns how you feel and gives you the right reset for the state you're in, in the time you've got.",
  ],
  // Key differentiator — gets a soft highlighter swipe in the resolution line.
  emphasis: "from the inside",
  // Symptom words (in the second line) accented in warm coral.
  accents: ["puffy", "heavy", "low"],
  aside: "(Coffee helps too. No judgment.)",
};

/** Trust strip — honest placeholders, clearly marked, easy to swap. */
export const trustStrip = {
  badges: [
    { label: "Built to fit you, not a fixed routine", note: "" },
    { label: "Loved by early testers", note: "placeholder, swap in real numbers" },
    { label: "As seen on TikTok", note: "placeholder, add your handle/links" },
  ],
};

export const featureSection = {
  eyebrow: "One calm app",
  title: "All your morning reset rituals in one place",
  body: "No more juggling face-yoga videos, breathing apps and random gua sha tutorials. Rouse guides you through a single, gentle morning flow, tailored to how puffy you feel today.",
  bullets: [
    {
      title: "Face massage & gua sha",
      text: "Guided strokes to de-puff cheeks, jaw and under-eyes. Hands-only mode included.",
    },
    {
      title: "Breathwork to wake up",
      text: "Simple breathing to shake off grogginess and calm a racing mind.",
    },
    {
      title: "Gentle bouncing & movement",
      text: "Light, low-effort movement to get your whole body feeling less heavy.",
    },
    {
      title: "Neck & shoulder release",
      text: "Loosen overnight tension so you stand taller and feel lighter.",
    },
  ],
  mockupCaption: "App preview placeholder, drop in your real screen here",
};

export const benefits = {
  eyebrow: "Why everyone loves it",
  title: "A reset for your face, your body, and your morning",
  cards: [
    {
      icon: "face",
      title: "De-puff your face",
      text: "Target morning puffiness around the eyes, cheeks and jaw with guided gua sha and massage.",
      cta: "Find my routine",
    },
    {
      icon: "body",
      title: "Wake up your body",
      text: "Gentle bouncing and movement to feel less heavy and more energized, before coffee.",
      cta: "Find my routine",
    },
    {
      icon: "calm",
      title: "A calm start to the day",
      text: "Breathwork and a slow, intentional ritual to set a softer, steadier tone for your morning.",
      cta: "Find my routine",
    },
  ],
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Not a pile of videos. A coach that knows how you feel.",
  steps: [
    {
      number: "01",
      title: "Tell it how you feel.",
      text: "Puffy, groggy, lethargic, tense, and why. Takes five seconds.",
    },
    {
      number: "02",
      title: "Get the one reset you need today.",
      text: "Matched to how you feel and the minutes you actually have. The moves are put in the right order for you, based on how you feel and what's worked before. No scrolling, no guessing.",
    },
    {
      number: "03",
      title: "It learns and keeps you consistent.",
      text: "Tracks what works, spots your patterns, and makes sure you actually show up tomorrow.",
    },
  ],
  microcopy: "Ordered for how you feel, not a generic playlist.",
};

/** Section 5 — what's actually in a reset + the private before/after feature. */
export const whatsInside = {
  eyebrow: "What's in a reset",
  title: "However long you've got, your whole system wakes up.",
  intro: "Every Rouse reset blends:",
  bullets: [
    "Lymphatic-style face massage and gua sha to de-puff",
    "Breathwork to switch your system on",
    "Gentle movement and bouncing to lift low energy and shake off the heavy feeling",
    "Neck, shoulder, and jaw release where tension hides",
  ],
  outro:
    "Choose hands-only or grab your gua sha. Set it to 3, 5, or 7 minutes. Done in less time than a coffee break.",
  beforeAfter: {
    label: "See it work",
    title: "Watch the difference, then and now",
    body: "Snap a quick before-and-after selfie around each session. Privately, just for you. Your progress, your eyes only.",
    sampleNote: "Sample, not a real user photo",
    privateNote: "Optional & private",
    beforeLabel: "Before",
    afterLabel: "After",
  },
};

/** Section 6 — the "why not just watch a TikTok?" differentiator band. */
export const whyNotTikTok = {
  eyebrow: "The difference",
  title: "Why not just watch a TikTok?",
  body: [
    "Because at 7am you don't want to scroll, compare, and guess.",
    "Random videos make you do the work. Rouse already knows what your face and body need right now, remembers what worked last time, and makes sure you actually show up.",
  ],
  punch: "A coach. Not a content pile.",
};

/**
 * Section 7 — "Backed by research" evidence carousel. Each slide pairs a
 * headline stat with a plain-language benefit and a clickable citation.
 *
 * Honesty guardrails (do NOT reword to overclaim):
 *  - Keep "up to 4× more circulation" (not "4× facial circulation").
 *  - Keep "supports / shown to," never "cures / detoxes."
 *  - The citation IS the credibility — keep every source link visible.
 */
export const research = {
  eyebrow: "The science",
  title: "Not woo. Backed by research.",
  subtitle:
    "The techniques inside every Rouse reset are studied — here's the science.",
  slides: [
    {
      stat: "Up to 4× more circulation",
      benefit:
        "Gua sha is shown to boost local blood flow — that fresh, awake, just-woke-up flush.",
      source: "Nielsen et al., Explore (NY), 2007",
      href: "https://pubmed.ncbi.nlm.nih.gov/17905355/",
    },
    {
      stat: "Measurable results in 8 weeks",
      benefit:
        "In a 2025 clinical trial, daily facial massage significantly improved facial contour, muscle tone, and skin elasticity.",
      source: "Journal of Cosmetic Dermatology, 2025",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12121324/",
    },
    {
      stat: "Looked ~3 years younger",
      benefit:
        "Consistent facial exercise improved the appearance of women aged 40–65 in a Northwestern Medicine study.",
      source: "JAMA Dermatology, 2018",
      href: "https://news.northwestern.edu/stories/2018/january/facial-exercises-help-middle-aged-women-appear-more-youthful",
    },
    {
      stat: "Calmer in minutes",
      benefit:
        "Slow, deep breathing shifts your nervous system toward \u201Crest and reset\u201D — measured by higher heart-rate variability.",
      source: "Neuroscience & Biobehavioral Reviews meta-analysis, 2022",
      href: "https://www.sciencedirect.com/science/article/abs/pii/S0149763422002007",
    },
    {
      stat: "Proven to lower stress",
      benefit:
        "Randomized trials show Qigong reduces stress and anxiety in healthy adults.",
      source: "BMC Complementary Medicine & Therapies meta-analysis, 2014",
      href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3893407/",
    },
    {
      stat: "Awake and calm at once",
      benefit:
        "After Qigong, practitioners report more calm, focus, and vitality — and their nervous system shifts toward \u201Crest and reset.\u201D",
      source: "Frontiers / J. Bodywork & Movement Therapies, 2021",
      href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8208883/",
    },
  ],
  disclaimer:
    "Rouse is a wellness and beauty ritual, not a medical treatment. These studies support the techniques we use; individual results vary, and the real magic is doing it daily.",
} as const;

export const mission = {
  eyebrow: "Our promise",
  title: "Mornings shouldn't feel like a fight with the mirror",
  body: "We built Rouse for anyone who feels puffy, heavy, low or tense, whenever it hits: women, men and the whole family. Not another rigid routine. A soft ritual that bends to the time you've got and helps you feel like yourself again. Beauty and wellness, made gentle and doable.",
  signature: "The Rouse team",
};

export const socialProof = {
  eyebrow: "Early tester love",
  title: "People are feeling the difference.",
  disclaimer: "Illustrative testimonials from early testing. Swap for your own before launch.",
  testimonials: [
    {
      quote:
        "I reach for it after bad nights and look like myself again before my coffee's even done.",
      name: "Maya, 34",
      tag: "Early tester",
      image: "/testimonials/maya.jpg",
    },
    {
      quote: "My 3pm slump used to wreck me. Now I do a reset and I'm back.",
      name: "Marcus, 39",
      tag: "Early tester",
      image: "/testimonials/marcus.jpg",
    },
    {
      quote: "Less puffy, less foggy, more awake by mid-afternoon. I'm hooked.",
      name: "Sam, 27",
      tag: "Early tester",
      image: "/testimonials/sam.jpg",
    },
  ],
};

/** Waitlist band — low-friction interest capture (writes to Supabase). */
export const waitlist = {
  eyebrow: "Be first in line",
  title: "Join the waitlist",
  sub: "We're putting the finishing touches on Rouse. Drop your email and you'll be the first to know when we open, with founding-member perks for early sign-ups.",
  placeholder: "you@email.com",
  cta: "Join the waitlist",
  privacy: "No spam, just a heads-up when we launch. Unsubscribe anytime.",
  successTitle: "You're on the list.",
  successBody: "Thanks for raising your hand. We'll email you the moment Rouse opens.",
};

export const faq = {
  eyebrow: "Good to know",
  title: "Questions people ask before starting",
  items: [
    {
      q: "Is this just for mornings?",
      a: "No. Mornings are the classic moment, but Rouse works whenever you feel puffy, lethargic, tense or foggy: a 3pm slump, after a flight, before going out, or at the end of a long day. Tell it how you feel and it picks the right reset.",
    },
    {
      q: "Is this medical lymphatic drainage?",
      a: "No. Rouse is a beauty and wellness ritual, not a medical treatment. Think of it as a smarter reset, not a clinic.",
    },
    {
      q: "Will the results last?",
      a: "It's a reset you reach for whenever you feel off. Many people make it a daily habit, and that's when it learns your patterns and gets better at picking for you.",
    },
    {
      q: "Do I need a gua sha?",
      a: "Nope. Every reset has a hands-only mode. Founding Members also get a gua sha shipped to them if they want to use one.",
    },
    {
      q: "When does it launch?",
      a: "Soon. Founding Members get first access the moment it's ready.",
    },
  ],
};

/** Section 8 — Founding Member offer shown on the landing page itself. */
export const foundingSection = {
  eyebrow: "Founding Member",
  title: "Become a Founding Member.",
  body: "Get Rouse for life at the founding price, plus your own Rouse gua sha shipped to your door.",
  cta: "Claim my founding spot",
  ctaProcessing: "Starting checkout…",
  // Shown when Stripe isn't configured in this environment.
  disabledNote: "Payments aren't live in this environment yet. Tap to start your reset instead.",
  secureNote: "Secure checkout · 7-day money-back guarantee",
};

export const footer = {
  blurb:
    "Rouse is a guided reset for whenever you feel off (face, body and breath) to help you look and feel refreshed.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Take the quiz", href: "/quiz" },
        { label: "How it works", href: "/#how-it-works" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Instagram", href: "https://instagram.com/", external: true },
        { label: "TikTok", href: "https://tiktok.com/", external: true },
        { label: "Email us", href: "mailto:hello@rouse.app", external: true },
      ],
    },
  ],
  appStores: {
    note: "Coming soon to",
    badges: ["App Store", "Google Play"],
  },
  disclaimer:
    "Rouse is a wellness and beauty ritual, not a medical device or treatment. Not intended to diagnose, treat, or cure any condition.",
  copyright: `© ${new Date().getFullYear()} Rouse. All rights reserved.`,
};

export const thankYou = {
  confirmedTitle: "You're a Founding Member 🎉",
  confirmedSub:
    "Your lifetime founding spot is locked in. We can't wait to make your off-days easier, and you got in at the lowest price we'll ever offer.",
  pendingTitle: "You're on the list 💌",
  pendingSub:
    "Your personalized plan is saved and your spot is reserved. Keep an eye on your inbox for early access.",
  launch: {
    title: "What happens next",
    items: [
      "We're putting the finishing touches on the Rouse app.",
      "Founding Members get first access before the public launch.",
      "Watch your inbox: your plan and early-access invite are on the way.",
    ],
  },
  referral: {
    title: "Bring a friend, you both get in early",
    sub: "Share your personal link. Every friend who joins helps us launch sooner, and moves you up the early-access list.",
    copyLabel: "Copy link",
    copiedLabel: "Copied!",
    shareText:
      "I just joined Rouse, a reset for whenever you feel off that de-puffs your face & body and lifts your energy in minutes. Get the founding price with my link:",
    shareTitle: "Rouse reset",
    captionCopied: "Caption copied! Paste it into your story 💛",
    referredCountLabel: "friends referred so far",
  },
  homeCta: "Back to home",
} as const;

export const cookieConsent = {
  message:
    "We use cookies and similar tech to measure our marketing and improve your experience. You can accept or decline analytics cookies.",
  accept: "Accept",
  decline: "Decline",
  privacyHref: "/privacy",
};
